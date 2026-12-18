(() => {
  const header = document.querySelector(".site-header");
  const toggle = header?.querySelector(".menu-toggle");
  const navigation = header?.querySelector("#site-nav");
  const label = toggle?.querySelector(".menu-toggle-label");
  const indicator = toggle?.querySelector("[aria-hidden='true']");

  if (!header || !toggle || !navigation || !label || !indicator) return;

  const desktopQuery = window.matchMedia("(min-width: 901px)");
  const setOpen = (open) => {
    navigation.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Close" : "Menu";
    indicator.textContent = open ? "−" : "+";
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) setOpen(false);
  });

  header.addEventListener("focusout", (event) => {
    if (!(event.relatedTarget instanceof Node) || !header.contains(event.relatedTarget)) {
      setOpen(false);
    }
  });

  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });

  setOpen(false);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) setOpen(false);
  });
  document.documentElement.classList.add("js", "navigation-ready");
})();
