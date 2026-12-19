/* Krishna Telecom catalogue assistant — no external API or customer-data collection */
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

  var catalogue=Array.isArray(products)?products:[];
  var drag=null, moved=false;
  var synonyms={
    fridge:['refrigerator','refrigerators','fridge','fridges'],
    tv:['tv','television','led tv','smart tv'],
    washing:['washing machine','washer','laundry'],
    ac:['ac','air conditioner','air conditioning'],
    purifier:['water purifier','ro','kent','aquaguard'],
    mixer:['mixer','mixer grinder','grinder'],
    cooler:['cooler','air cooler'],
    microwave:['microwave','oven'],
    iron:['iron','dry iron'],
    flour:['atta chakki','flour mill','chakki']
  };
  function normal(s){return String(s||'').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();}
  function language(s){
    if(/[ऀ-ॿ]/.test(s))return 'hi';
    var t=' '+normal(s)+' ';
    if(/\b(kya|kaise|kitna|kitne|chahiye|dikhao|batao|hai|mujhe|mein|ke|ka|ki|aur|sasta|mehenga|wala|wali|bhejo|karo|price batao)\b/.test(t))return 'hinglish';
    return 'en';
  }
  function sayFor(lang,en,hi,hinglish){return lang==='hi'?hi:lang==='hinglish'?hinglish:en;}
  function addMessage(text,who,productsToShow){
    var bubble=document.createElement('div');bubble.className='kt-assistant-message '+who;
    bubble.appendChild(document.createTextNode(text));
    if(productsToShow&&productsToShow.length){
      var list=document.createElement('div');list.className='kt-assistant-results';
      productsToShow.forEach(function(p){
        var card=document.createElement('div');card.className='kt-assistant-product';
        var title=document.createElement('strong');title.textContent=p.title;
        var detail=document.createElement('span');detail.textContent=(p.brand||'')+' · '+(p.model||p.category||'');
        var price=document.createElement('span');price.textContent=p.priceLabel||'Price on request — please confirm with store';
        var link=document.createElement('a');link.href='https://wa.me/919950499288?text='+encodeURIComponent('Hello Krishna Telecom, please share price and availability for '+p.title+' (Model: '+(p.model||'')+').');link.target='_blank';link.rel='noopener';link.textContent='Ask on WhatsApp';
        card.append(title,detail,price,link);list.appendChild(card);
      });
      bubble.appendChild(list);
    }
    messages.appendChild(bubble);messages.scrollTop=messages.scrollHeight;
  }
  function findProducts(query,limit){
    var q=normal(query),tokens=q.split(' ').filter(function(w){return w.length>2;});
    Object.keys(synonyms).forEach(function(k){if(synonyms[k].some(function(w){return q.indexOf(w)>=0;})){tokens=tokens.concat(synonyms[k]);}});
    var unique=tokens.filter(function(x,i,a){return a.indexOf(x)===i;});
    return catalogue.map(function(p){
      var hay=normal([p.title,p.brand,p.model,p.category,(p.specs||[]).join(' ')].join(' '));
      var score=0;unique.forEach(function(t){if(hay.indexOf(t)>=0)score+=t.length>4?3:1;});
      if(q.indexOf('under')>=0||q.indexOf('below')>=0||q.indexOf('budget')>=0){
        var m=q.match(/(?:under|below|budget)\s*(?:rs\.?|₹)?\s*([\d,]+)/);
        if(m){var cap=Number(m[1].replace(/,/g,''));var amount=Number(String(p.priceLabel||'').replace(/[^0-9]/g,''));if(amount&&amount<=cap)score+=2;else if(amount>cap)score-=4;}
      }
      return {p:p,score:score};
    }).filter(function(x){return x.score>0;}).sort(function(a,b){return b.score-a.score;}).slice(0,limit||4).map(function(x){return x.p;});
  }
  function extractBudget(raw){
    var text=String(raw||'').toLowerCase();
    var intent=/(under|below|within|less than|upto|up to|max(?:imum)?|budget|ke andar|ke ander|andar|ander|ke under|तक|कम|अंदर|भीतर|hazar|hazaar|हजार|हज़ार|thousand|\\b\\d+\\s*k\\b)/i.test(text);
    if(!intent)return null;
    var match=text.match(/(?:₹|rs\\.?\\s*)?(\\d[\\d,]*(?:\\.\\d+)?)\\s*(k|thousand|hazaar|hazar|हजार|हज़ार)?/i);
    if(!match)return null;
    var amount=Number(match[1].replace(/,/g,''));
    var unit=(match[2]||'').toLowerCase();
    if(unit&&amount<1000)amount*=1000;
    return Number.isFinite(amount)&&amount>0?amount:null;
  }
  function listedPrice(p){
    var raw=String(p.priceLabel||p.price||'');
    var match=raw.match(/[₹]\\s*([\\d,]+)|(?:rs\\.?|inr)\\s*([\\d,]+)/i);
    if(match)return Number((match[1]||match[2]).replace(/,/g,''));
    var fallback=raw.match(/\\b(\\d[\\d,]{2,})\\b/);
    return fallback?Number(fallback[1].replace(/,/g,'')):0;
  }
  function answer(raw){
    var lang=language(raw),q=normal(raw);
    if(/\b(hi|hello|hey|namaste|namaskar|hii|suno)\b/.test(q)||/नमस्ते|नमस्कार|हेलो/.test(raw)){
      return {text:sayFor(lang,'Hello! What product are you looking for today?','नमस्ते! आज आपको कौन-सा प्रोडक्ट चाहिए?','Hello! Aaj kaunsa product dekhna hai?')};
    }
    if(/\b(whatsapp|call|contact|address|location|direction|store|shop|phone|number)\b/.test(q)||/व्हाट्सऐप|पता|दुकान|फोन/.test(raw)){
      return {text:sayFor(lang,'Store: Opp. MM Honda, Mandli Road, Simalwara. Open daily, 8 AM–8 PM. You can call or WhatsApp +91 99504 99288.','दुकान: MM Honda के सामने, Mandli Road, Simalwara। रोज़ सुबह 8 से रात 8 बजे तक। WhatsApp/Call: +91 99504 99288।','Store Simalwara mein, Opp. MM Honda, Mandli Road. Daily 8 AM–8 PM. WhatsApp: +91 99504 99288.')};
    }
    if(/\b(compare|comparison|versus|vs)\b/.test(q)||/तुलना|मुकाबला/.test(raw)){
      var pieces=q.split(/\b(?:vs|versus|and|aur)\b/).filter(Boolean);
      var a=findProducts(pieces[0]||q,2),b=findProducts(pieces[1]||'',2);
      var chosen=[];
      if(a.length)chosen.push(a[0]);if(b.length&&(!chosen.length||b[0].id!==chosen[0].id))chosen.push(b[0]);
      if(chosen.length<2){var fallback=findProducts(q,4);chosen=fallback.slice(0,2);}
      if(chosen.length>=2)return {text:sayFor(lang,'Here are two catalogue matches. Check the listed specifications and confirm exact variant and warranty with the store.','ये दो catalogue matches हैं। Specifications देखें और exact variant व warranty दुकान से confirm करें।','Ye 2 catalogue matches hain. Specs compare kar lo; exact variant aur warranty store se confirm karna.'),items:chosen};
      return {text:sayFor(lang,'Tell me both product names or models, for example: Samsung TV vs LG TV.','दोनों product के नाम या model लिखें, जैसे Samsung TV vs LG TV।','Dono product names/models likho, jaise Samsung TV vs LG TV.')};
    }
    var budget=extractBudget(raw);
    if(budget){
      var budgetMatches=findProducts(q,catalogue.length).filter(function(p){
        var price=listedPrice(p);
        return price>0&&price<=budget;
      }).sort(function(a,b){return listedPrice(a)-listedPrice(b);}).slice(0,4);
      if(budgetMatches.length){
        return {text:sayFor(lang,'These TV/product options have catalogue prices within ₹'+budget.toLocaleString('en-IN')+'. Please confirm the final shop price and stock.','₹'+budget.toLocaleString('en-IN')+' के अंदर catalogue में ये options मिले हैं। Final price और stock दुकान से confirm करें।','₹'+budget.toLocaleString('en-IN')+' ke andar ye catalogue options mile hain. Final price aur stock store se confirm kar lena.'),items:budgetMatches};
      }
      return {text:sayFor(lang,'I could not find a product in this category with a listed price within ₹'+budget.toLocaleString('en-IN')+'. Try a higher budget or ask the store for unlisted offers.','इस category में ₹'+budget.toLocaleString('en-IN')+' के अंदर listed price वाला product नहीं मिला। Budget बढ़ाकर देखें या store से offers पूछें।','Is category mein ₹'+budget.toLocaleString('en-IN')+' ke andar listed price wala product nahi mila. Budget badha kar try karo ya store se offers poochho.')};
    }
    var matches=findProducts(q,4);
    if(matches.length){
      var isGuidance=/\b(feature|features|spec|specs|warranty|capacity|power|ton|litre|liter|difference|guide|suitable|best for)\b/.test(q)||/फीचर|स्पेसिफिकेशन|वारंटी|कितने लीटर/.test(raw);
      if(isGuidance){
        var p=matches[0],spec=(p.specs||[]).slice(0,5);
        var info=spec.length?spec.join(' · '):'Detailed specifications are not listed yet.';
        return {text:sayFor(lang,'Product details for '+p.title+': '+info+'. Warranty coverage varies by exact model; please verify the manufacturer warranty card and store details.',''+p.title+' की जानकारी: '+info+'। Warranty exact model के हिसाब से बदलती है; manufacturer warranty card और दुकान से confirm करें।',p.title+' ke details: '+info+'. Warranty exact model par depend karti hai—store se confirm karna.'),items:[p]};
      }
      if(/\b(price|cost|rate|kitna|how much|best price)\b/.test(q)||/कीमत|दाम|कितने रुपये/.test(raw)){
        return {text:sayFor(lang,'These are catalogue price references. Final price, stock and offer must be confirmed by Krishna Telecom.','ये catalogue में दिए गए price references हैं। Final price, stock और offer Krishna Telecom से confirm करें।','Ye catalogue price references hain. Final price aur stock store se confirm kar lena.'),items:matches.slice(0,3)};
      }
      return {text:sayFor(lang,'I found these matching products in the store catalogue:','मुझे catalogue में ये products मिले हैं:','Catalogue mein ye matching products mile hain:'),items:matches.slice(0,3)};
    }
    if(/\b(price|product|model|buy|purchase|order|chahiye|show|find|search)\b/.test(q)||/चाहिए|दिखाओ|खरीदना|प्रोडक्ट/.test(raw)){
      return {text:sayFor(lang,'I could not find an exact match. Try a category or brand, such as refrigerator, AC, LG TV or KENT purifier.','Exact product नहीं मिला। Category या brand लिखें, जैसे refrigerator, AC, LG TV या KENT purifier।','Exact match nahi mila. Category/brand try karo—fridge, AC, LG TV ya KENT purifier.')};
    }
    return {text:sayFor(lang,'I can help find products, show catalogue price references, compare two items, explain listed specifications or connect you to WhatsApp.','मैं products ढूँढ सकता हूँ, catalogue price बता सकता हूँ, दो products compare कर सकता हूँ, listed specifications समझा सकता हूँ या WhatsApp से जोड़ सकता हूँ।','Main products find, catalogue prices, comparison, specs aur WhatsApp contact mein help kar sakta hoon. Aap kya dekhna chahte hain?')};
  }
  function send(text){
    var value=String(text||'').trim();if(!value)return;
    addMessage(value,'user');input.value='';
    var result=answer(value);addMessage(result.text,'bot',result.items);
  }
  function open(){
    panel.hidden=false;launcher.setAttribute('aria-expanded','true');input.focus();
  }
  function close(){panel.hidden=true;launcher.setAttribute('aria-expanded','false');launcher.focus();}
  launcher.addEventListener('click',function(){if(moved){moved=false;return;}if(panel.hidden)open();else close();});
  closeButton.addEventListener('click',close);
  form.addEventListener('submit',function(e){e.preventDefault();send(input.value);});
  if(suggestions)suggestions.addEventListener('click',function(e){var btn=e.target.closest('[data-prompt]');if(btn)send(btn.getAttribute('data-prompt'));});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden)close();});

  launcher.addEventListener('pointerdown',function(e){
    if(e.button!==0)return;
    var rect=launcher.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,left:rect.left,top:rect.top,pointerId:e.pointerId};moved=false;
    launcher.setPointerCapture(e.pointerId);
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
  function endDrag(){if(drag){drag=null;setTimeout(function(){moved=false;},0);}}
  launcher.addEventListener('pointerup',endDrag);launcher.addEventListener('pointercancel',endDrag);
})();