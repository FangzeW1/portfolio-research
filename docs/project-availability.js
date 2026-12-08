(() => {
  const notices = [...document.querySelectorAll(".project-pending-notice")];
  for (const notice of notices) {
    const button = notice.querySelector(".project-try-pending");
    const message = notice.querySelector(".project-pending-message");
    if (!button || !message) continue;
    const close = () => {
      message.hidden = true;
      button.setAttribute("aria-expanded", "false");
    };
    button.addEventListener("click", () => {
      const opening = message.hidden;
      notices.forEach(n => {
        const msg = n.querySelector(".project-pending-message");
        const btn = n.querySelector(".project-try-pending");
        if (msg) msg.hidden = true;
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
      message.hidden = !opening;
      button.setAttribute("aria-expanded", String(opening));
    });
    document.addEventListener("click", event => {
      if (!notice.contains(event.target)) close();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !message.hidden) {
        close();
        button.focus();
      }
    });
  }
})();
