/* Krishna Telecom catalogue assistant — catalogue-only, no external API */
(function(){
  'use strict';
  var launcher=document.getElementById('ktAssistantLauncher');
  var panel=document.getElementById('ktAssistantPanel');
  var closeButton=document.getElementById('ktAssistantClose');
  var form=document.getElementById('ktAssistantForm');
  var input=document.getElementById('ktAssistantInput');
  var messages=document.getElementById('ktAssistantMessages');
  var suggestions=document.getElementById('ktAssistantSuggestions');
  if(!launcher||!panel||!form||!input||!messages)return;

  var catalogue=(typeof products!=='undefined'&&Array.isArray(products))?products:[];
  var drag=null,moved=false,lastCategory=null,lastBudget=null,lastResults=[],lastQuery='';
  var categories=[
    {name:'LED TVs',terms:['tv','tvs','television','televisions','led tv','smart tv','qled','oled','टीवी','टेलीविजन']},
    {name:'Refrigerators',terms:['fridge','fridges','refrigerator','refrigerators','freezer','फ्रिज','फ्रीज','रेफ्रिजरेटर']},
    {name:'Washing Machines',terms:['washing machine','washing machines','washer','washers','laundry','वाशिंग मशीन','कपड़े धोने की मशीन']},
    {name:'Air Conditioners',terms:['ac','air conditioner','air conditioners','air conditioning','split ac','window ac','एसी']},
    {name:'Water Purifiers',terms:['water purifier','water purifiers','purifier','purifiers','ro','kent','aquaguard','आरओ','वॉटर प्यूरिफायर']},
    {name:'Mixer Grinders',terms:['mixer','mixer grinder','mixer grinders','grinder','मिक्सर','मिक्सर ग्राइंडर']},
    {name:'Microwave Ovens',terms:['microwave','microwave oven','oven','माइक्रोवेव']},
    {name:'Air Coolers',terms:['air cooler','air coolers','cooler','coolers','कूलर']},
    {name:'Flour Mills',terms:['atta chakki','flour mill','flour mills','chakki','आटा चक्की']},
    {name:'Irons',terms:['dry iron','steam iron','iron','इस्त्री']},
    {name:'Induction Cooktops',terms:['induction','induction cooktop','इंडक्शन']}
  ];
  var stop=/^(mujhe|mere|liye|ke|ka|ki|ko|me|mein|under|below|within|upto|up|to|budget|andar|ander|hazar|hazaar|thousand|rupees|rupee|rs|inr|price|cost|rate|batao|batana|dikhao|dikhana|show|find|search|please|want|need|buy|best|good|koi|sa|se|tak|hai|he|chahiye|wala|wali|aur|or|the|a|an|for|of|on|my|can|you|suggest|recommend|options|option|product|products|kaunsa|kaunsi|kitne|kitna|kya|karo|compare|comparison|vs|versus)$/i;
  function normal(s){
    return String(s||'').toLowerCase().replace(/[‐‑‒–—]/g,'-').replace(/[^\p{L}\p{N}\s.-]/gu,' ').replace(/\s+/g,' ').trim();
  }
  function language(s){
    if(/[ऀ-ॿ]/.test(s))return 'hi';
    return /\b(mujhe|mere|liye|chahiye|batao|batana|dikhao|dikhana|kitna|kitne|kaunsa|kaunsi|ke|andar|ander|hazar|hazaar|hai|mein|sasta|mehenga|karo|wala|wali|bhejo|aur)\b/i.test(normal(s))?'hinglish':'en';
  }
  function say(lang,en,hi,hinglish){return lang==='hi'?hi:lang==='hinglish'?hinglish:en;}
  function priceOf(p){
    var raw=String(p&&p.priceLabel||'');
    var m=raw.match(/₹\s*([\d,]+(?:\.\d+)?)/)||raw.match(/\b(?:rs\.?|inr)\s*([\d,]+(?:\.\d+)?)/i);
    return m?Number(m[1].replace(/,/g,'')):null;
  }
  function detectCategory(q){
    var found=categories.filter(function(c){return c.terms.some(function(t){
      var term=normal(t);
      if(term==='ac'||term==='ro'||term==='tv')return new RegExp('(^|\\s)'+term+'($|\\s)','i').test(q);
      return q.indexOf(term)>=0;
    });});
    return found.length?found[0].name:null;
  }
  function extractBudget(raw){
    var q=normal(raw);
    var intent=/(under|below|within|less than|upto|up to|maximum|max\b|budget|ke andar|ke ander|andar|ander|tak|तक|कम|अंदर|भीतर|hazar|hazaar|हजार|हज़ार|thousand|\d\s*k\b)/i.test(q);
    if(!intent)return null;
    var m=q.match(/(?:₹|rs\.?\s*|inr\s*)?(\d[\d,]*(?:\.\d+)?)\s*(k|thousand|hazaar|hazar|हजार|हज़ार)?/i);
    if(!m)return null;
    var n=Number(m[1].replace(/,/g,'')),unit=(m[2]||'').toLowerCase();
    if(unit&&n<1000)n*=1000;
    return Number.isFinite(n)&&n>0?n:null;
  }
  function queryTerms(q){
    return q.split(/\s+/).filter(function(w){return w.length>1&&!stop.test(w)&&! /^\d+$/.test(w);});
  }
  function searchProducts(raw,limit){
    var q=normal(raw),category=detectCategory(q),budget=extractBudget(raw);
    var terms=queryTerms(q);
    var ranked=catalogue.map(function(p){
      var title=normal(p.title),brand=normal(p.brand),model=normal(p.model),cat=normal(p.category);
      var hay=normal([p.title,p.brand,p.model,p.category,(p.specs||[]).join(' ')].join(' '));
      var score=0;
      if(category&&p.category===category)score+=14;
      if(category&&p.category!==category)return {p:p,score:-100};
      terms.forEach(function(t){
        if(title.indexOf(t)>=0)score+=5;
        else if(brand.indexOf(t)>=0)score+=7;
        else if(model.indexOf(t)>=0)score+=8;
        else if(cat.indexOf(t)>=0)score+=4;
        else if(hay.indexOf(t)>=0)score+=2;
      });
      var price=priceOf(p);
      if(budget!==null)score=price!==null&&price<=budget?score+3:-100;
      return {p:p,score:score};
    }).filter(function(x){return x.score>0;});
    ranked.sort(function(a,b){
      if(b.score!==a.score)return b.score-a.score;
      var pa=priceOf(a.p),pb=priceOf(b.p);
      return budget!==null?(pa===null?1:pb===null?-1:pa-pb):0;
    });
    return ranked.slice(0,limit||4).map(function(x){return x.p;});
  }
  function addMessage(text,who,items){
    var bubble=document.createElement('div');bubble.className='kt-assistant-message '+who;
    bubble.appendChild(document.createTextNode(text));
    if(items&&items.length){
      var list=document.createElement('div');list.className='kt-assistant-results';
      items.forEach(function(p){
        var card=document.createElement('div');card.className='kt-assistant-product';
        var title=document.createElement('strong');title.textContent=p.title||'Product';
        var detail=document.createElement('span');detail.textContent=(p.brand||'')+' · '+(p.model||p.category||'');
        var price=document.createElement('span');price.textContent=p.priceLabel||'Price on request — confirm with store';
        var link=document.createElement('a');
        link.href='https://wa.me/919950499288?text='+encodeURIComponent('Hello Krishna Telecom, please share price and availability for '+(p.title||'this product')+' (Model: '+(p.model||'')+').');
        link.target='_blank';link.rel='noopener';link.textContent='Ask on WhatsApp';
        card.append(title,detail,price,link);list.appendChild(card);
      });
      bubble.appendChild(list);
    }
    messages.appendChild(bubble);messages.scrollTop=messages.scrollHeight;
  }
  function answer(raw){
    var lang=language(raw),q=normal(raw),category=detectCategory(q),budget=extractBudget(raw);
    if(!q)return {text:say(lang,'I’m your Krishna Telecom shopping helper. Tell me what you need, your budget, or the brand you prefer.','मैं Krishna Telecom का shopping helper हूँ। बताइए आपको क्या चाहिए, आपका budget कितना है या कौन-सा brand पसंद है।','Main Krishna Telecom ka shopping helper hoon. Batao kya chahiye, budget kitna hai, ya kaunsa brand pasand hai.')};
    if(/^(hi|hello|hey|namaste|namaskar|hii|suno|नमस्ते|नमस्कार|हेलो)$/.test(q)){
      return {text:say(lang,'Namaste and welcome to Krishna Telecom! I can help you shortlist products, check catalogue prices and compare models. What are you shopping for today?','नमस्ते! Krishna Telecom में आपका स्वागत है। मैं products shortlist करने, catalogue prices देखने और models compare करने में मदद कर सकता हूँ। आज क्या देख रहे हैं?','Namaste! Krishna Telecom mein welcome hai. Main aapke budget ke hisaab se products shortlist karne, prices dekhne aur models compare karne mein help karunga. Aaj kya lena dekh rahe hain?')};
    }
    if(/\b(whatsapp|call|contact|address|location|direction|store|shop|phone|number|timing|hours)\b/.test(q)||/व्हाट्सऐप|पता|दुकान|फोन|समय/.test(raw)){
      return {text:say(lang,'Krishna Telecom: Opp. MM Honda, Mandli Road, Simalwara. Open daily 8 AM–8 PM. Call/WhatsApp: +91 99504 99288.','कृष्णा टेलीकॉम: MM Honda के सामने, Mandli Road, Simalwara। रोज़ सुबह 8 से रात 8 बजे तक। Call/WhatsApp: +91 99504 99288।','Store: Opp. MM Honda, Mandli Road, Simalwara. Daily 8 AM–8 PM. Call/WhatsApp: +91 99504 99288.')};
    }
    if(/\b(compare|comparison|versus|vs)\b/.test(q)||/तुलना|मुकाबला/.test(raw)){
      var pieces=q.split(/\b(?:vs|versus|and|aur)\b/).map(function(x){return x.trim();}).filter(Boolean);
      var left=searchProducts(pieces[0]||q,1),right=searchProducts(pieces[1]||'',1);
      var chosen=[];
      if(left.length)chosen.push(left[0]);
      if(right.length&&(!chosen.length||right[0].id!==chosen[0].id))chosen.push(right[0]);
      if(chosen.length===2)return {text:say(lang,'Here are the two closest catalogue matches. Compare the listed model, price and specifications; confirm warranty and stock with the store.','ये दोनों catalogue matches हैं। Model, price और specifications compare करें; warranty और stock दुकान से confirm करें।','Ye dono catalogue matches hain. Model, price aur specs compare karo; warranty aur stock store se confirm karna.'),items:chosen};
      return {text:say(lang,'Please name both products or models, for example: Samsung TV vs LG TV.','कृपया दोनों products या models के नाम लिखें, जैसे Samsung TV vs LG TV।','Dono products/models ke naam likho, jaise Samsung TV vs LG TV.')};
    }
    var isPrice=/\b(price|cost|rate|kitna|kitne|how much|best price|कीमत|दाम)\b/.test(q)||/कीमत|दाम|कितने रुपये/.test(raw);
    var isSpecs=/\b(feature|features|spec|specs|warranty|capacity|power|ton|litre|liter|difference|guide|suitable|details|detail)\b/.test(q)||/फीचर|स्पेसिफिकेशन|वारंटी|कितने लीटर/.test(raw);
    var follow=/^(aur|aur dikhao|more|more options|show more|cheaper|saste|sasta|aur saste|next|dusre|doosre|other options|और|और दिखाओ|और बताओ|सस्ते|अगले)$/i.test(q);
    if(follow&&lastQuery&&lastResults.length){return {text:say(lang,'Of course — here are a few more options from the same search.','बिल्कुल — उसी search में कुछ और options ये रहे।','Bilkul — usi search mein kuch aur options ye rahe.'),items:lastResults.slice(0,3)};}
    if(category)lastCategory=category;if(budget!==null)lastBudget=budget;
    var items=searchProducts(raw,4);
    if(budget!==null&&!category){return {text:say(lang,'Sure! What are you looking for within this budget — a TV, fridge, washing machine, AC or something else?','ज़रूर! इस budget में क्या देख रहे हैं — TV, fridge, washing machine, AC या कुछ और?','Bilkul! Is budget mein kya dekh rahe ho — TV, fridge, washing machine, AC ya kuch aur?')};}
    if(budget!==null){
      if(items.length){lastResults=items;lastQuery=raw;return {text:say(lang,'These catalogue products match your category and are listed at or below ₹'+budget.toLocaleString('en-IN')+'. Prices and stock must be confirmed by the store.','आपकी category में ₹'+budget.toLocaleString('en-IN')+' या उससे कम listed price वाले products मिले हैं। Final price और stock दुकान से confirm करें।','Aapki category mein ₹'+budget.toLocaleString('en-IN')+' ya usse kam ke listed-price products mile hain. Final price aur stock store se confirm kar lena.'),items:items};}
      return {text:say(lang,'I could not find a listed-price '+(category||'product')+' within ₹'+budget.toLocaleString('en-IN')+'. I will not show higher-priced items as if they fit your budget. Ask the store about unlisted offers.','₹'+budget.toLocaleString('en-IN')+' के अंदर listed price वाला '+(category||'product')+' नहीं मिला। इससे महंगे products को budget में दिखाना सही नहीं होगा। Unlisted offers के लिए दुकान से पूछें।','₹'+budget.toLocaleString('en-IN')+' ke andar listed-price '+(category||'product')+' nahi mila. Main mehange products ko budget match bolkar nahi dikhaunga. Store se offers pooch sakte ho.')};
    }
    if(items.length){lastResults=items;lastQuery=raw;
      if(isSpecs){
        var p=items[0],spec=(p.specs||[]).slice(0,6);
        return {text:say(lang,'Listed details for '+p.title+': '+(spec.length?spec.join(' · '):'Detailed specifications are not listed in the catalogue')+'. Please verify warranty for the exact model.',''+p.title+' की listed details: '+(spec.length?spec.join(' · '):'इसकी detailed specifications catalogue में उपलब्ध नहीं हैं')+'। Exact model की warranty confirm करें।',p.title+' ke listed details: '+(spec.length?spec.join(' · '):'Detailed specs catalogue mein listed nahi hain')+'. Exact model ki warranty confirm karna.'),items:[p]};
      }
      if(isPrice)return {text:say(lang,'These are catalogue price references. The store must confirm the final selling price, current offer and stock.','ये catalogue price references हैं। Final selling price, current offer और stock दुकान से confirm करें।','Ye catalogue price references hain. Final selling price, current offer aur stock store se confirm kar lena.'),items:items.slice(0,3)};
      return {text:say(lang,'I found these matching products in the catalogue:','Catalogue में ये matching products मिले:','Catalogue mein ye matching products mile:'),items:items.slice(0,3)};
    }
    if(category)return {text:say(lang,'I could not find a matching '+category+' in the current catalogue. You can ask the store about other models.','मौजूदा catalogue में matching '+category+' नहीं मिला। दूसरे models के लिए दुकान से पूछ सकते हैं।','Current catalogue mein matching '+category+' nahi mila. Dusre models ke liye store se pooch sakte ho.')};
    if(/\b(price|product|model|buy|purchase|order|chahiye|show|find|search|suggest|recommend)\b/.test(q)||/चाहिए|दिखाओ|खरीदना|प्रोडक्ट/.test(raw)){
      return {text:say(lang,'I could not identify that product. Try a category or brand such as refrigerator, TV, AC, LG, Samsung or KENT.','यह product समझ नहीं आया। Refrigerator, TV, AC, LG, Samsung या KENT जैसी category/brand लिखें।','Product samajh nahi aaya. Fridge, TV, AC, LG, Samsung ya KENT jaisi category/brand try karo.')};
    }
    return {text:say(lang,'I’m here to make shopping easier — tell me the product, budget, preferred brand or what matters most (price, size or features). I’ll use the store catalogue and won’t guess missing prices or stock.','आपकी shopping आसान बनाने के लिए मैं यहाँ हूँ। Product, budget, पसंदीदा brand या आपकी priority (price, size या features) बताइए। मैं store catalogue के आधार पर जवाब दूँगा और missing price/stock का अंदाज़ा नहीं लगाऊँगा।','Shopping easy banate hain! Product, budget, favourite brand ya priority (price, size, features) batao. Main store catalogue se help karunga aur missing price/stock guess nahi karunga.')};
  }
  function send(text){
    var value=String(text||'').trim();if(!value)return;
    addMessage(value,'user');input.value='';
    try{var result=answer(value);addMessage(result.text,'bot',result.items);}
    catch(err){addMessage('Sorry, I could not process that. Please try a product category or contact the store on WhatsApp.','bot');}
  }
  function open(){panel.hidden=false;launcher.setAttribute('aria-expanded','true');input.focus();}
  function close(){panel.hidden=true;launcher.setAttribute('aria-expanded','false');launcher.focus();}
  launcher.addEventListener('click',function(){if(moved){moved=false;return;}if(panel.hidden)open();else close();});
  if(closeButton)closeButton.addEventListener('click',close);
  form.addEventListener('submit',function(e){e.preventDefault();send(input.value);});
  if(suggestions)suggestions.addEventListener('click',function(e){var btn=e.target.closest('[data-prompt]');if(btn)send(btn.getAttribute('data-prompt'));});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden)close();});
  launcher.addEventListener('pointerdown',function(e){
    if(e.button!==0)return;
    var rect=launcher.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,left:rect.left,top:rect.top,pointerId:e.pointerId};moved=false;
    if(launcher.setPointerCapture)launcher.setPointerCapture(e.pointerId);
  });
  launcher.addEventListener('pointermove',function(e){
    if(!drag||drag.pointerId!==e.pointerId)return;
    var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.abs(dx)+Math.abs(dy)>7)moved=true;
    if(!moved)return;
    var x=Math.max(8,Math.min(window.innerWidth-launcher.offsetWidth-8,drag.left+dx));
    var y=Math.max(8,Math.min(window.innerHeight-launcher.offsetHeight-8,drag.top+dy));
    launcher.style.left=x+'px';launcher.style.top=y+'px';launcher.style.right='auto';launcher.style.bottom='auto';
  });
  function endDrag(){if(drag){drag=null;if(moved)setTimeout(function(){moved=false;},80);}}
  launcher.addEventListener('pointerup',endDrag);launcher.addEventListener('pointercancel',endDrag);
})();