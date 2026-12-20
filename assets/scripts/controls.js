(function () {
  "use strict";

  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!button || !nav) return;

  function setMenu(open) {
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  }

  function isOpen() {
    return button.getAttribute("aria-expanded") === "true";
  }

  button.addEventListener("click", () => setMenu(!isOpen()));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && isOpen()) {
      setMenu(false);
      button.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!button.contains(event.target)) setMenu(false);
  });
  document.addEventListener("focusin", event => {
    if (!button.contains(event.target) && !nav.contains(event.target)) setMenu(false);
  });
  window.matchMedia("(max-width: 52rem)").addEventListener("change", () => setMenu(false));
  window.addEventListener("pagehide", () => setMenu(false));

  const form = document.querySelector(".contact-form");
  if (!form) return;

  const { profile, pages } = window.SITE_CONTENT;
  const page = pages.contact;
  const fields = form.elements;
  const status = form.querySelector("[data-form-status]");
  const addressStatus = document.querySelector("[data-address-status]");

  function validate(field) {
    const error = document.getElementById(field.id + "-error");
    let reason = "";
    if (!field.value.trim()) reason = page.required;
    else if (field.type === "email" && (!field.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim()))) {
      reason = page.invalidEmail;
    }
    error.textContent = reason;
    if (reason) {
      field.setAttribute("aria-invalid", "true");
      field.setAttribute("aria-describedby", error.id);
    } else {
      field.removeAttribute("aria-invalid");
      field.removeAttribute("aria-describedby");
    }
    return !reason;
  }

  form.addEventListener("input", event => {
    status.textContent = "";
    if (event.target.hasAttribute("aria-invalid")) validate(event.target);
  });

  function body() {
    const signature = [fields.name.value.trim(), fields.email.value.trim()].filter(Boolean).join("\n");
    return [fields.message.value.trim(), signature].filter(Boolean).join("\n\n");
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    status.textContent = "";
    const invalid = Array.from(form.querySelectorAll("[required]")).filter(field => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    const subject = encodeURIComponent(fields.subject.value.trim());
    const encoded = encodeURIComponent(body().replace(/\n/g, "\r\n"));
    status.textContent = page.mailReady;
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${encoded}`;
  });

  async function copy(text, target, success, fallback) {
    try {
      await navigator.clipboard.writeText(text);
      target.textContent = success;
    } catch {
      fallback();
      target.textContent = "Le texte est sélectionné. Copiez-le avec le raccourci de votre appareil.";
    }
  }

  document.querySelector("[data-copy-address]").addEventListener("click", () => {
    copy(profile.email, addressStatus, "Adresse copiée.", () => {
      const selection = window.getSelection();
      selection.selectAllChildren(document.querySelector("dd a"));
    });
  });

  form.querySelector("[data-copy-message]").addEventListener("click", () => {
    if (!fields.message.value.trim()) {
      validate(fields.message);
      fields.message.focus();
      return;
    }
    copy(fields.message.value, status, "Message copié.", () => fields.message.select());
  });
})();
