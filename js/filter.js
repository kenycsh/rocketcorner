const artistFilter = document.getElementById("artistFilter");
const setFilter = document.getElementById("setFilter");
const typeFilter = document.getElementById("typeFilter");
const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");
const clearBtn = document.getElementById("clearFilters");

function applyFilters() {
  let filtered = allCards.filter(card => {
    const artistOk =
      !artistFilter.value || card.artist === artistFilter.value;

    const setOk =
      !setFilter.value || card.set === setFilter.value;

    const typeOk =
      !typeFilter.value || (card.types && card.types.includes(typeFilter.value));

    // prices are placeholders for now
    const priceOk = true;

    return artistOk && setOk && typeOk && priceOk;
  });

  renderCards(filtered);
}

/* ======================
   EVENT LISTENERS
====================== */
artistFilter.addEventListener("change", applyFilters);
setFilter.addEventListener("change", applyFilters);
typeFilter.addEventListener("change", applyFilters);

/* ======================
   CLEAR FILTERS
====================== */
clearBtn.addEventListener("click", () => {
  artistFilter.value = "";
  setFilter.value = "";
  typeFilter.value = "";
  minPrice.value = "";
  maxPrice.value = "";

  renderCards(allCards);
});

const sidebar = document.getElementById("sidebar");
const toggleSidebar = document.getElementById("toggleSidebar");

toggleSidebar.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});
