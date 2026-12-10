(() => {
  "use strict";
  if (document.querySelector(".portfolio-assistant")) return;
  // Avoid a second chat inside the dedicated full-size RAG experience.
  if (location.pathname.endsWith("/rag-chatbot.html")) return;

  const CHAT_URL = "https://rag.fwang-is373.lol/?compact=1";
  const OPEN_KEY = "portfolio-assistant-open-v1";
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
  heading.textContent = "✦ Knowledge Explorer";
  const subtitle = document.createElement("span");
  subtitle.textContent = "Grounded answers · Portfolio directions";

  const close = document.createElement("button");
  close.type = "button";
  close.className = "portfolio-assistant-close";
  close.textContent = "×";
  close.setAttribute("aria-label", "Minimize portfolio assistant");
  header.append(heading, subtitle, close);
  panel.append(header);
  root.append(panel, launcher);
  document.body.append(root);

  let iframe = null;
  function ensureFrame() {
    if (iframe) return;
    iframe = document.createElement("iframe");
    iframe.className = "portfolio-assistant-frame";
    iframe.title = "Portfolio Knowledge Explorer";
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    iframe.setAttribute("loading", "lazy");
    // The frame may ask the RAG API but cannot navigate its parent.
    iframe.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox");
    iframe.src = CHAT_URL;
    panel.append(iframe);
  }
  function setOpen(open, moveFocus = true) {
    panel.hidden = !open;
    root.classList.toggle("is-open", open);
    launcher.setAttribute("aria-expanded", String(open));
    launcher.setAttribute("aria-label", open ? "Minimize portfolio assistant" : "Open portfolio assistant");
    launcher.querySelector("span:last-child").textContent = open ? "Minimize assistant" : "Ask about my work";
    if (open) {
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
  // Restore only a user-initiated open state. The iframe remains lazy until then.
  try { if (sessionStorage.getItem(OPEN_KEY) === "1") setOpen(true, false); } catch {}
})();
