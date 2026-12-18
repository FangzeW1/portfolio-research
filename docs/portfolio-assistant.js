(() => {
  "use strict";
  if (document.querySelector(".portfolio-assistant")) return;
  // Avoid a second chat inside the dedicated full-size RAG experience.
  if (location.pathname.endsWith("/rag-chatbot.html")) return;

  const CHAT_URL = "https://rag.fwang-is373.lol/?compact=1";
  const OPEN_KEY = "portfolio-assistant-open-v1";
  const mobile = matchMedia("(max-width:760px)");
  function openMobileChat() {
    const destination = new URL(CHAT_URL);
    destination.searchParams.set("mobile", "1");
    destination.searchParams.set("return", location.pathname + location.hash);
    // Avoid opening the chat again when the user returns to the portfolio.
    try { sessionStorage.setItem(OPEN_KEY, "0"); } catch {}
    window.location.assign(destination.href);
  }
  const root = document.createElement("aside");
  root.className = "portfolio-assistant";
  root.setAttribute("aria-label", "Portfolio assistant");

  const launcher = document.createElement("button");
  launcher.type = "button";
  launcher.className = "portfolio-assistant-launcher";
  launcher.setAttribute("aria-controls", "portfolio-assistant-panel");
  launcher.setAttribute("aria-expanded", "false");
  launcher.setAttribute("aria-label", "Open portfolio assistant");
  launcher.innerHTML = '<span aria-hidden="true" class="portfolio-assistant-star">✦</span><span>Ask about my work</span>';

  const panel = document.createElement("section");
  panel.id = "portfolio-assistant-panel";
  panel.className = "portfolio-assistant-panel";
  panel.setAttribute("aria-label", "Knowledge Explorer chat");
  panel.hidden = true;

  const header = document.createElement("div");
  header.className = "portfolio-assistant-header";
  const heading = document.createElement("strong");
  heading.textContent = "✦ RAG-powered portfolio guide";
  const subtitle = document.createElement("span");
  subtitle.textContent = "Knowledge Explorer";

  const close = document.createElement("button");
  close.type = "button";
  close.className = "portfolio-assistant-close";
  close.textContent = "×";
  close.setAttribute("aria-label", "Minimize portfolio assistant");
  header.append(heading, subtitle, close);
  panel.append(header);
  root.append(panel, launcher);
  document.body.append(root);

  // The mobile keyboard changes the visible viewport on some browsers without
  // resizing the layout viewport. Keep the open sheet in that visible area.
  const visualViewport = window.visualViewport;
  function syncViewport() {
    if (!visualViewport) return;
    root.style.setProperty("--assistant-viewport-height", visualViewport.height + "px");
    root.style.setProperty("--assistant-viewport-top", visualViewport.offsetTop + "px");
  }
  visualViewport?.addEventListener("resize", syncViewport);
  visualViewport?.addEventListener("scroll", syncViewport);
  syncViewport();

  let iframe = null;
  function ensureFrame() {
    if (iframe) return;
    iframe = document.createElement("iframe");
    iframe.className = "portfolio-assistant-frame";
    iframe.title = "Portfolio Knowledge Explorer";
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    // Load only after an explicit open (or an existing open state), then
    // reveal the correctly sized compact view after the frame has loaded.
    const frameSlot = document.createElement("div");
    frameSlot.className = "portfolio-assistant-frame-slot";
    frameSlot.setAttribute("aria-busy", "true");
    const loading = document.createElement("div");
    loading.className = "portfolio-assistant-loading";
    loading.setAttribute("role", "status");
    loading.textContent = "Loading Knowledge Explorer…";
    frameSlot.append(loading);
    iframe.hidden = true;
    iframe.setAttribute("loading", "eager");
    iframe.addEventListener("load", () => {
      iframe.hidden = false;
      loading.remove();
      frameSlot.setAttribute("aria-busy", "false");
    }, { once: true });
    // The frame may ask the RAG API but cannot navigate its parent.
    iframe.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox");
    iframe.src = CHAT_URL;
    frameSlot.append(iframe);
    panel.append(frameSlot);
  }
  function setOpen(open, moveFocus = true) {
    if (open && mobile.matches) { openMobileChat(); return; }
    panel.hidden = !open;
    root.classList.toggle("is-open", open);
    launcher.setAttribute("aria-expanded", String(open));
    launcher.setAttribute("aria-label", open ? "Minimize portfolio assistant" : "Open portfolio assistant");
    launcher.querySelector("span:last-child").textContent = open ? "Minimize assistant" : "Ask about my work";
    if (open) {
      syncViewport();
      ensureFrame();
      if (moveFocus) close.focus();
    } else if (moveFocus) launcher.focus();
    try { sessionStorage.setItem(OPEN_KEY, open ? "1" : "0"); } catch {}
  }
  launcher.addEventListener("click", () => setOpen(panel.hidden));
  close.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !panel.hidden) setOpen(false);
  });
  // A desktop-to-mobile resize while the assistant is open switches to the
  // same full-screen page used by the dedicated mobile chatbot.
  mobile.addEventListener("change", () => { if (mobile.matches && !panel.hidden) openMobileChat(); });
  // Restore only a user-initiated open state. The iframe remains lazy until then.
  try { if (sessionStorage.getItem(OPEN_KEY) === "1") setOpen(true, false); } catch {}
})();
