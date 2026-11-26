document.addEventListener("DOMContentLoaded", async () => {
  const isInPages = window.location.pathname.includes("/pages/");
  const root = isInPages ? "../" : "";

  // Los componentes se cargan con fetch, por eso el sitio debe abrirse desde un servidor local.
  const scrollTopPlaceholder = document.createElement("div");
  scrollTopPlaceholder.setAttribute("data-component", "scroll-top");
  document.body.appendChild(scrollTopPlaceholder);

  const placeholders = document.querySelectorAll("[data-component]");

  for (const placeholder of placeholders) {
    try {
      const response = await fetch(`${root}components/${placeholder.dataset.component}.html`);
      if (!response.ok) continue;

      const html = (await response.text()).replace(/\{\{ROOT\}\}/g, root);
      const wrapper = document.createElement("div");
      wrapper.innerHTML = html.trim();
      placeholder.replaceWith(wrapper.firstElementChild);
    } catch (error) {
      console.warn(`No se pudo cargar el componente ${placeholder.dataset.component}:`, error);
    }
  }

  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.getElementById("nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("hidden") === false;
      navMenu.classList.toggle("flex", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const currentPath = window.location.pathname.endsWith("/")
    ? `${window.location.pathname}index.html`
    : window.location.pathname;

  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    if (new URL(link.href).pathname === currentPath) {
      link.classList.replace("text-slate-200", "text-white");
      link.classList.add("font-semibold");
      link.setAttribute("aria-current", "page");
    }
  });

  const yearElement = document.getElementById("currentYear");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const scrollTopScript = document.createElement("script");
  scrollTopScript.src = `${root}assets/js/scroll-to-top.js`;
  document.body.appendChild(scrollTopScript);
});
