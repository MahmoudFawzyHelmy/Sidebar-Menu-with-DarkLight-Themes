const sidebar = document.querySelector(".sidebar");
const sidebarToggleBtn = document.querySelector(".sidebar-toggle");
const themeToggleBtn = document.querySelector(".theme-toggle");
const themeText = document.querySelector(".theme-text");
const themeIcon = document.querySelector(".theme-icon");
const mobileOverlay = document.querySelector(".mobile-overlay");
const metaThemeColor = document.querySelector('meta[name="theme-color"]');

const savedTheme = localStorage.getItem("lumina-theme");
if (savedTheme === "dark") document.body.classList.add("dark-theme");

function updateThemeControls() {
  const isDark = document.body.classList.contains("dark-theme");
  themeText.textContent = isDark ? "Light mode" : "Dark mode";
  themeIcon.textContent = isDark ? "light_mode" : "dark_mode";
  themeToggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  metaThemeColor.setAttribute("content", isDark ? "#111827" : "#f6f7fb");
}

updateThemeControls();

sidebarToggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  const isCollapsed = sidebar.classList.contains("collapsed");
  sidebarToggleBtn.setAttribute("aria-expanded", String(!isCollapsed));
  sidebarToggleBtn.setAttribute("aria-label", isCollapsed ? "Expand sidebar" : "Collapse sidebar");
});

mobileOverlay.addEventListener("click", () => {
  sidebar.classList.add("collapsed");
  sidebarToggleBtn.setAttribute("aria-expanded", "false");
  sidebarToggleBtn.setAttribute("aria-label", "Expand sidebar");
});

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  localStorage.setItem("lumina-theme", document.body.classList.contains("dark-theme") ? "dark" : "light");
  updateThemeControls();
});

document.querySelectorAll(".menu-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelector(".menu-link.active")?.classList.remove("active");
    document.querySelector(".menu-link[aria-current]")?.removeAttribute("aria-current");
    link.classList.add("active");
    link.setAttribute("aria-current", "page");

    if (window.matchMedia("(max-width: 720px)").matches) {
      sidebar.classList.add("collapsed");
    }
  });
});

const searchInput = document.querySelector(".search-form input");
document.querySelectorAll(".menu-link").forEach((link) => {
  link.title = link.querySelector(".menu-label")?.textContent || "";
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  document.querySelectorAll(".menu-list li").forEach((item) => {
    const label = item.textContent.toLowerCase();
    item.hidden = Boolean(query) && !label.includes(query);
  });
});

function syncMobileSidebar() {
  if (window.matchMedia("(max-width: 720px)").matches) {
    sidebar.classList.add("collapsed");
    sidebarToggleBtn.setAttribute("aria-expanded", "false");
  } else {
    sidebarToggleBtn.setAttribute("aria-expanded", String(!sidebar.classList.contains("collapsed")));
  }
}

syncMobileSidebar();
window.addEventListener("resize", syncMobileSidebar);
