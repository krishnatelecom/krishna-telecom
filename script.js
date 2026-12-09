document.getElementById("year").textContent = new Date().getFullYear();

const searchForm = document.getElementById("searchForm");
searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const term = document.getElementById("searchInput").value.trim().toLowerCase();
  if (!term) return;
  const matches = [...document.querySelectorAll(".product, .category, .more-grid div")]
    .filter(item => item.textContent.toLowerCase().includes(term));
  document.querySelectorAll(".product, .category, .more-grid div").forEach(item => {
    item.style.outline = "";
  });
  if (matches.length) {
    matches[0].scrollIntoView({behavior: "smooth", block: "center"});
    matches.forEach(item => item.style.outline = "2px solid #f2bd24");
  } else {
    alert("No matching product found. Please contact us on WhatsApp for help.");
  }
});
