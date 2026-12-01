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

const $ = (id) => document.getElementById(id);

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

function saveTour(tour) {
  localStorage.setItem(TOUR_STORAGE_KEY, JSON.stringify(tour));
}

function loadBanners() {
  const value = loadJSON(BANNER_STORAGE_KEY, []);
  return Array.isArray(value) ? value : [];
}

function saveBanners(banners) {
  localStorage.setItem(BANNER_STORAGE_KEY, JSON.stringify(banners));
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function updateDashboard(tour) {
  $("dashboardTourTitle").textContent = tour.title || "—";
  $("dashboardDestination").textContent = tour.destination || "—";
  $("dashboardDate").textContent = tour.date || "—";
  $("dashboardPrice").textContent = tour.price || "—";
  $("dashboardPhone").textContent = tour.phone || "—";
}

function createPanel(className) {
  const old = document.querySelector("." + className);
  if (old) old.remove();

  const panel = document.createElement("section");
  panel.className = className;
  document.body.appendChild(panel);
  return panel;
}

function openEditPanel() {
  const tour = loadTour();
  const panel = createPanel("edit-panel");

  panel.innerHTML = `
    <div class="edit-panel-inner">
      <div class="edit-header">
        <div>
          <p class="eyebrow">EDIT TOUR</p>
          <h2>Tour Information</h2>
        </div>
        <button class="close-edit" id="closeEditButton" type="button">×</button>
      </div>

      <form class="tour-edit-form" id="tourEditForm">
        <div class="form-grid">
          <div class="form-group">
            <label for="editTitle">Tour Name</label>
            <input id="editTitle" value="${escapeHTML(tour.title)}" required>
          </div>
          <div class="form-group">
            <label for="editDestination">Destination</label>
            <input id="editDestination" value="${escapeHTML(tour.destination)}" required>
          </div>
        </div>

        <div class="form-group">
          <label for="editDescription">Description</label>
          <textarea id="editDescription">${escapeHTML(tour.description)}</textarea>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="editPrice">মূল্য / Price</label>
            <input id="editPrice" value="${escapeHTML(tour.price)}" required>
          </div>
          <div class="form-group">
            <label for="editDate">তারিখ / Date</label>
            <input id="editDate" value="${escapeHTML(tour.date)}" required>
          </div>
        </div>

        <div class="form-group">
          <label for="editPhone">Phone Number</label>
          <input id="editPhone" value="${escapeHTML(tour.phone)}" required>
        </div>

        <div class="form-actions">
          <button class="primary-button" type="submit">Save Tour</button>
          <button class="secondary-button" id="cancelEditButton" type="button">Cancel</button>
        </div>
        <div class="save-message" id="editSaveMessage"></div>
      </form>
    </div>
  `;

  $("closeEditButton").onclick = closeEditPanel;
  $("cancelEditButton").onclick = closeEditPanel;

  $("tourEditForm").onsubmit = (event) => {
    event.preventDefault();

    const updated = {
      title: $("editTitle").value.trim(),
      destination: $("editDestination").value.trim(),
      description: $("editDescription").value.trim(),
      price: $("editPrice").value.trim(),
      date: $("editDate").value.trim(),
      phone: $("editPhone").value.trim()
    };

    saveTour(updated);
    updateDashboard(updated);

    $("editSaveMessage").textContent = "Saved successfully.";
  };
}

function closeEditPanel() {
  document.querySelector(".edit-panel")?.remove();
}

function openBannerComposer() {
  const tour = loadTour();
  const panel = createPanel("banner-composer-panel");

  panel.innerHTML = `
    <div class="banner-composer-inner">
      <div class="edit-header">
        <div>
          <p class="eyebrow">BANNER COMPOSER</p>
          <h2>Create Tour Banner</h2>
        </div>
        <button class="close-edit" id="closeBannerButton" type="button">×</button>
      </div>

      <div class="composer-layout">
        <div class="composer-controls">
          <div class="form-group">
            <label for="bannerTitle">Event / Tour Name</label>
            <input id="bannerTitle" value="${escapeHTML(tour.title)}">
          </div>

          <div class="form-group">
            <label for="bannerDate">তারিখ / Date</label>
            <input id="bannerDate" value="${escapeHTML(tour.date)}">
          </div>

          <div class="form-group">
            <label for="bannerPrice">মূল্য / Price</label>
            <input id="bannerPrice" value="${escapeHTML(tour.price)}">
          </div>

          <div class="form-group">
            <label for="bannerPhone">Phone Number</label>
            <input id="bannerPhone" value="${escapeHTML(tour.phone)}">
          </div>

          <div class="form-group">
            <label for="bannerExtra">Extra Text</label>
            <input id="bannerExtra" placeholder="Example: Limited Seats">
          </div>

          <div class="form-group">
            <label for="bannerImage">Background Image</label>
            <input id="bannerImage" type="file" accept="image/*">
          </div>

          <div class="composer-buttons">
            <button class="primary-button" id="saveBannerButton" type="button">Save Banner</button>
            <button class="secondary-button" id="cancelBannerButton" type="button">Close</button>
          </div>

          <div class="save-message" id="bannerSaveMessage"></div>
        </div>

        <div>
          <p class="preview-label">Live Preview</p>
          <div class="banner-preview" id="bannerPreview">
            <div class="preview-overlay">
              <div class="preview-content">
                <h3 id="previewTitle"></h3>
                <span class="preview-date" id="previewDate"></span>
                <span class="preview-price" id="previewPrice"></span>
                <span class="preview-extra" id="previewExtra"></span>
                <span class="preview-phone" id="previewPhone"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  $("closeBannerButton").onclick = closeBannerComposer;
  $("cancelBannerButton").onclick = closeBannerComposer;

  const fields = ["bannerTitle", "bannerDate", "bannerPrice", "bannerExtra", "bannerPhone"];
  fields.forEach((id) => $(id).addEventListener("input", updateBannerPreview));

  $("bannerImage").addEventListener("change", handleBannerImage);
  $("saveBannerButton").onclick = saveCurrentBanner;

  updateBannerPreview();
}

function updateBannerPreview() {
  $("previewTitle").textContent = $("bannerTitle").value || "Your Tour";
  $("previewDate").textContent = $("bannerDate").value || "";
  $("previewPrice").textContent = $("bannerPrice").value || "";
  $("previewExtra").textContent = $("bannerExtra").value || "";
  $("previewPhone").textContent = $("bannerPhone").value || "";
}

function handleBannerImage(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = () => {
    $("bannerPreview").style.backgroundImage = `url("${reader.result}")`;
    $("bannerPreview").dataset.image = reader.result;
  };

  reader.readAsDataURL(file);
}

function saveCurrentBanner() {
  const banners = loadBanners();

  const banner = {
    id: Date.now().toString(),
    title: $("bannerTitle").value.trim(),
    date: $("bannerDate").value.trim(),
    price: $("bannerPrice").value.trim(),
    phone: $("bannerPhone").value.trim(),
    extra: $("bannerExtra").value.trim(),
    image: $("bannerPreview").dataset.image || "",
    createdAt: new Date().toISOString()
  };

  banners.push(banner);
  saveBanners(banners);

  $("bannerSaveMessage").textContent = "Banner saved successfully.";
}

function closeBannerComposer() {
  document.querySelector(".banner-composer-panel")?.remove();
}

function openBannerLibrary() {
  const banners = loadBanners();
  const panel = createPanel("edit-panel");

  const cards = banners.length
    ? banners.slice().reverse().map((banner) => `
      <div class="action-card" style="cursor:default">
        <strong>${escapeHTML(banner.title || "Untitled Banner")}</strong>
        <span>${escapeHTML(banner.date || "")} · ${escapeHTML(banner.price || "")}</span>
        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
          <button class="primary-button" data-use-banner="${escapeHTML(banner.id)}" type="button">Use</button>
          <button class="secondary-button" data-delete-banner="${escapeHTML(banner.id)}" type="button">Delete</button>
        </div>
      </div>
    `).join("")
    : "<p>No saved banners yet. Create your first banner from Banner Composer.</p>";

  panel.innerHTML = `
    <div class="edit-panel-inner">
      <div class="edit-header">
        <div>
          <p class="eyebrow">BANNER LIBRARY</p>
          <h2>Saved Banners</h2>
        </div>
        <button class="close-edit" id="closeLibraryButton" type="button">×</button>
      </div>
      <div class="action-grid">${cards}</div>
    </div>
  `;

  $("closeLibraryButton").onclick = () => panel.remove();

  panel.querySelectorAll("[data-delete-banner]").forEach((button) => {
    button.onclick = () => {
      const id = button.dataset.deleteBanner;
      saveBanners(loadBanners().filter((item) => item.id !== id));
      openBannerLibrary();
    };
  });

  panel.querySelectorAll("[data-use-banner]").forEach((button) => {
    button.onclick = () => {
      const banner = loadBanners().find((item) => item.id === button.dataset.useBanner);
      if (!banner) return;
      localStorage.setItem("personal_tour_composer_current_banner", JSON.stringify(banner));
      alert("Banner selected as the current banner.");
    };
  });
}

function setupButtons() {
  $("editTourButton").onclick = openEditPanel;
  $("bannerButton").onclick = openBannerComposer;
  $("libraryButton").onclick = openBannerLibrary;

  $("settingsButton").onclick = () => {
    alert("Settings will be expanded in the final project stage.");
  };
}

function init() {
  updateDashboard(loadTour());
  setupButtons();
}

document.addEventListener("DOMContentLoaded", init);
