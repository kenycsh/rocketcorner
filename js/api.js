const POKEMONTCG_KEY = "c3e6e10b-a30d-4751-82e5-c2d4748a812c";

let allCards = [];
let currentLanguage = "";

const cardGrid = document.getElementById("cardGrid");
const languageFilter = document.getElementById("languageFilter");

languageFilter.addEventListener("change", () => {
  currentLanguage = languageFilter.value;
  loadCards();
});

async function loadCards() {
  allCards = [];
  cardGrid.innerHTML = "Cargando Cartas...";

  if (currentLanguage === "jp") {
    await fetchTCGDex();
  } else {
    await fetchPokemonTCG(currentLanguage);
  }

  renderCards(allCards);
  populateFilters(allCards, {
  artist: artistFilter.value,
  set: setFilter.value,
  type: typeFilter.value
});

}

/* ======================
   POKEMONTCG.IO (EN / ES)
====================== */
async function fetchPokemonTCG(lang) {
  const response = await fetch(
    `https://api.pokemontcg.io/v2/cards?pageSize=50`,
    {
      headers: {
        "X-Api-Key": POKEMONTCG_KEY
      }
    }
  );

  const data = await response.json();

  data.data.forEach(card => {
    allCards.push({
      id: card.id,
      name: card.name,
      image: card.images.small,
      artist: card.artist || "Desconocido",
      set: card.set?.name || "Desconocido",
      types: card.types || [],
      language: lang || "en"
    });
  });
}

/* ======================
   TCGDEX (JP)
====================== */
async function fetchTCGDex() {
  const response = await fetch("https://api.tcgdex.net/v2/jp/cards");
  const data = await response.json();

  data.slice(0, 50).forEach(card => {
    allCards.push({
      id: card.id,
      name: card.name,
      image: card.image + "/low.webp",
      artist: card.illustrator || "Desconocido",
      set: card.set?.name || "Desconocido",
      types: card.types || [],
      language: "jp"
    });
  });
}

/* ======================
   RENDER
====================== */
async function renderCards(cards) {
  cardGrid.innerHTML = "";

  const { data: inventory } = await supabase
    .from("cards_inventory")
    .select("*");

  cards.forEach(card => {
    const inv = inventory?.find(
      i => i.card_api_id === card.id && i.language === card.language
    );

    const priceText = inv
      ? `Precio: S/ ${inv.price}`
      : "No Disponible";

    const el = document.createElement("div");
    el.className = "card";

    el.innerHTML = `
      <img src="${card.image}" alt="${card.name}">
      <div class="name">${card.name}</div>
      <div class="price">${priceText}</div>
    `;

    cardGrid.appendChild(el);
  });
}

/* ======================
   FILTER POPULATION
====================== */
function populateFilters(cards, previous = {}) {
  const artists = new Set();
  const sets = new Set();
  const types = new Set();

  cards.forEach(c => {
    if (c.artist) artists.add(c.artist);
    if (c.set) sets.add(c.set);
    c.types.forEach(t => types.add(t));
  });

  fillSelect("artistFilter", artists, previous.artist);
  fillSelect("setFilter", sets, previous.set);
  fillSelect("typeFilter", types, previous.type);
}

function fillSelect(id, values, selectedValue) {
  const select = document.getElementById(id);
  select.innerHTML = `<option value="">Todos</option>`;

  [...values].sort().forEach(v => {
    const o = document.createElement("option");
    o.value = v;
    o.textContent = v;

    if (v === selectedValue) {
      o.selected = true;
    }

    select.appendChild(o);
  });
}