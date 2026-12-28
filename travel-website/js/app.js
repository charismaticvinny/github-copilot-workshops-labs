const destinations = [
  {
    name: "Santorini",
    country: "Greece",
    category: "Beaches",
    region: "Europe",
    dailyCost: 240,
    description: "Whitewashed villages and unforgettable sunsets over the Aegean Sea.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=900&q=85",
    alt: "White buildings and blue sea in Santorini"
  },
  {
    name: "Kyoto",
    country: "Japan",
    category: "Cities",
    region: "Asia",
    dailyCost: 185,
    description: "Ancient temples, peaceful gardens, and beautifully preserved streets.",
    image: "https://images.pexels.com/photos/402028/pexels-photo-402028.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Traditional Japanese temple in Kyoto"
  },
  {
    name: "Banff",
    country: "Canada",
    category: "Mountains",
    region: "North America",
    dailyCost: 210,
    description: "Turquoise lakes framed by dramatic peaks and alpine forests.",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=85",
    alt: "Mountain lake in Banff National Park"
  },
  {
    name: "Bali",
    country: "Indonesia",
    category: "Nature",
    region: "Asia",
    dailyCost: 95,
    description: "Lush rice terraces, tropical forests, and calm island beaches.",
    image: "https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Temple and tropical landscape in Bali"
  },
  {
    name: "Amalfi Coast",
    country: "Italy",
    category: "Beaches",
    region: "Europe",
    dailyCost: 320,
    description: "Clifftop towns, colorful harbors, and sparkling Mediterranean water.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=85",
    alt: "Coastal villages along the Amalfi Coast"
  },
  {
    name: "Cape Town",
    country: "South Africa",
    category: "Nature",
    region: "Africa",
    dailyCost: 175,
    description: "Wild coastlines, mountain trails, and a vibrant waterfront city.",
    image: "https://images.pexels.com/photos/259967/pexels-photo-259967.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Mountain and ocean view near Cape Town"
  },
  {
    name: "New York",
    country: "United States",
    category: "Cities",
    region: "North America",
    dailyCost: 420,
    description: "Iconic neighborhoods, world-class art, and energy at every corner.",
    image: "https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=900&q=85",
    alt: "New York City skyline"
  },
  {
    name: "Dolomites",
    country: "Italy",
    category: "Mountains",
    region: "Europe",
    dailyCost: 225,
    description: "Jagged limestone peaks, alpine meadows, and scenic hiking routes.",
    image: "https://images.pexels.com/photos/2832034/pexels-photo-2832034.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Green alpine meadow in the Dolomites"
  }
];

const grid = document.querySelector("#destination-grid");
const emptyState = document.querySelector("#empty-state");
const resultCount = document.querySelector("#result-count");
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search-input");
const filterButtons = document.querySelectorAll(".filter-button");
const regionFilter = document.querySelector("#region-filter");
const priceFilter = document.querySelector("#price-filter");
const clearFiltersButton = document.querySelector("#clear-filters");
const menuButton = document.querySelector("#menu-button");
const mobileMenu = document.querySelector("#mobile-menu");
const favoritesButton = document.querySelector("#favorites-button");
const favoritesButtonMobile = document.querySelector("#favorites-button-mobile");
const favoritesCount = document.querySelector("#favorites-count");
const favoritesCountMobile = document.querySelector("#favorites-count-mobile");
const favoritesDialog = document.querySelector("#favorites-dialog");
const closeFavoritesButton = document.querySelector("#close-favorites");
const favoritesList = document.querySelector("#favorites-list");

let activeCategory = "All";
let searchTimer;
let favoriteNames = loadFavorites();

const regions = [...new Set(destinations.map((destination) => destination.region))].sort();
regions.forEach((region) => {
  regionFilter.add(new Option(region, region));
});

function createDestinationCard(destination) {
  const isFavorite = favoriteNames.includes(destination.name);
  return `
    <article class="destination-card">
      <div class="destination-image-wrap">
        <img src="${destination.image}" alt="${destination.alt}" loading="lazy">
        <button type="button" class="favorite-button ${isFavorite ? "is-favorite" : ""}" data-favorite="${destination.name}" aria-label="${isFavorite ? "Remove" : "Add"} ${destination.name} ${isFavorite ? "from" : "to"} favorites" aria-pressed="${isFavorite}">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"></path>
          </svg>
        </button>
      </div>
      <div class="p-5">
        <div class="mb-3 flex items-center justify-between gap-3">
          <span class="rounded-full bg-mint px-3 py-1 text-xs font-bold text-forest">${destination.category}</span>
          <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">${destination.country}</span>
        </div>
        <h3 class="font-display text-xl font-extrabold text-slate-900">${destination.name}</h3>
        <p class="mt-2 min-h-[48px] text-sm leading-6 text-slate-600">${destination.description}</p>
        <p class="mt-4 text-sm font-bold text-ocean">Est. $${destination.dailyCost} / day</p>
      </div>
    </article>
  `;
}

function loadFavorites() {
  try {
    const saved = JSON.parse(window.localStorage.getItem("roamly-favorites") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  window.localStorage.setItem("roamly-favorites", JSON.stringify(favoriteNames));
  updateFavoritesCount();
  renderFavoritesList();
}

function toggleFavorite(destinationName) {
  if (favoriteNames.includes(destinationName)) {
    favoriteNames = favoriteNames.filter((name) => name !== destinationName);
  } else {
    favoriteNames = [...favoriteNames, destinationName];
  }
  saveFavorites();
  renderDestinations();
}

function updateFavoritesCount() {
  favoritesCount.textContent = favoriteNames.length;
  favoritesCountMobile.textContent = favoriteNames.length;
}

function renderFavoritesList() {
  const favorites = destinations.filter((destination) => favoriteNames.includes(destination.name));

  if (favorites.length === 0) {
    favoritesList.innerHTML = `
      <div class="favorites-empty">
        <p class="font-bold text-slate-800">No favorite destinations yet</p>
        <p class="mt-2 text-sm text-slate-500">Tap a heart on a destination to save it here.</p>
      </div>
    `;
    return;
  }

  favoritesList.innerHTML = favorites.map((destination) => `
    <article class="favorite-list-item">
      <img src="${destination.image}" alt="${destination.alt}">
      <div class="min-w-0">
        <h3 class="truncate font-display font-extrabold text-slate-900">${destination.name}</h3>
        <p class="mt-1 text-xs font-semibold text-slate-500">${destination.country} · Est. $${destination.dailyCost} / day</p>
      </div>
      <button type="button" class="remove-favorite-button" data-remove-favorite="${destination.name}" aria-label="Remove ${destination.name} from favorites">
        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4 fill-current">
          <path d="M9 3h6l1 2h4v2H4V5h4l1-2Zm-2 6h10l-1 10H8L7 9Z"></path>
        </svg>
      </button>
    </article>
  `).join("");
}

function renderDestinations() {
  const query = searchInput.value.trim().toLowerCase();
  const matches = destinations.filter((destination) => {
    const matchesCategory = activeCategory === "All" || destination.category === activeCategory;
    const matchesRegion = regionFilter.value === "All" || destination.region === regionFilter.value;
    const matchesPrice = matchesPriceRange(destination.dailyCost, priceFilter.value);
    const searchableText = `${destination.name} ${destination.country} ${destination.region} ${destination.category} ${destination.description}`.toLowerCase();
    return matchesCategory && matchesRegion && matchesPrice && searchableText.includes(query);
  });

  grid.innerHTML = matches.map(createDestinationCard).join("");
  emptyState.classList.toggle("hidden", matches.length !== 0);
  resultCount.textContent = `Showing ${matches.length} ${matches.length === 1 ? "destination" : "destinations"}`;
}

function matchesPriceRange(dailyCost, range) {
  switch (range) {
    case "under-100":
      return dailyCost < 100;
    case "100-200":
      return dailyCost >= 100 && dailyCost <= 199;
    case "200-400":
      return dailyCost >= 200 && dailyCost <= 399;
    case "400-plus":
      return dailyCost > 400;
    default:
      return true;
  }
}

function clearFilters() {
  window.clearTimeout(searchTimer);
  searchInput.value = "";
  regionFilter.value = "All";
  priceFilter.value = "All";
  activeCategory = "All";

  filterButtons.forEach((button) => {
    const isActive = button.dataset.category === "All";
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  renderDestinations();
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  window.clearTimeout(searchTimer);
  renderDestinations();
  document.querySelector("#destinations").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", () => {
  window.clearTimeout(searchTimer);
  searchTimer = window.setTimeout(renderDestinations, 300);
});

regionFilter.addEventListener("change", renderDestinations);
priceFilter.addEventListener("change", renderDestinations);
clearFiltersButton.addEventListener("click", clearFilters);

grid.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favorite);
  }
});

favoritesList.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-favorite]");
  if (removeButton) {
    toggleFavorite(removeButton.dataset.removeFavorite);
  }
});

function openFavorites() {
  renderFavoritesList();
  if (typeof favoritesDialog.showModal === "function") {
    favoritesDialog.showModal();
  } else {
    favoritesDialog.setAttribute("open", "");
  }
  mobileMenu.classList.add("hidden");
  menuButton.setAttribute("aria-expanded", "false");
}

favoritesButton.addEventListener("click", openFavorites);
favoritesButtonMobile.addEventListener("click", openFavorites);

closeFavoritesButton.addEventListener("click", () => {
  favoritesDialog.close();
});

favoritesDialog.addEventListener("click", (event) => {
  const dialogBounds = favoritesDialog.getBoundingClientRect();
  const clickedOutside =
    event.clientX < dialogBounds.left ||
    event.clientX > dialogBounds.right ||
    event.clientY < dialogBounds.top ||
    event.clientY > dialogBounds.bottom;

  if (clickedOutside) {
    favoritesDialog.close();
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });
    renderDestinations();
  });
});

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  mobileMenu.classList.toggle("hidden", isOpen);
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    mobileMenu.classList.add("hidden");
  });
});

updateFavoritesCount();
renderFavoritesList();
renderDestinations();
