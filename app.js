const TOUR_STORAGE_KEY = "personal_tour_composer_data";
const BANNER_STORAGE_KEY = "personal_tour_composer_banners";

const DEFAULT_TOUR = {
  title: "Your Tour Details",
  destination: "Not set",
  description: "Your latest tour information will appear here.",
  price: "Not set",
  date: "Not set",
  phone: "Not set"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function loadTour() {
  return { ...DEFAULT_TOUR, ...loadJSON(TOUR_STORAGE_KEY, {}) };
}

function loadBanners() {
  const value = loadJSON(BANNER_STORAGE_KEY, []);
  return Array.isArray(value) ? value : [];
}

function $(id) {
  return document.getElementById(id);
}

function renderTour(tour) {
  $("tourTitle").textContent = tour.title || DEFAULT_TOUR.title;
  $("tourDestination").textContent = tour.destination || "Not set";
  $("tourDate").textContent = tour.date || "Not set";
  $("tourPrice").textContent = tour.price || "Not set";
  $("tourPhone").textContent = tour.phone || "Not set";
  $("tourDescription").textContent =
    tour.description || DEFAULT_TOUR.description;
}

function renderBanner(tour) {
  const banners = loadBanners();
  const banner = banners.length ? banners[banners.length - 1] : null;
  const box = $("publicBanner");

  if (!banner) {
    $("publicBannerTitle").textContent = tour.title || "Your Tour";
    $("publicBannerDate").textContent = tour.date || "Set a date from the dashboard";
    $("publicBannerPrice").textContent = tour.price || "Set a price from the dashboard";
    return;
  }

  $("publicBannerTitle").textContent = banner.title || tour.title || "Your Tour";
  $("publicBannerDate").textContent = banner.date || tour.date || "";
  $("publicBannerPrice").textContent = banner.price || tour.price || "";

  if (banner.extra) {
    const extra = document.createElement("span");
    extra.textContent = banner.extra;
    $("publicBannerDate").insertAdjacentElement("afterend", extra);
  }

  if (banner.image) {
    box.style.backgroundImage = `url("${banner.image}")`;
    box.classList.remove("empty-banner");
  }
}

function init() {
  const tour = loadTour();
  renderTour(tour);
  renderBanner(tour);
}

document.addEventListener("DOMContentLoaded", init);
