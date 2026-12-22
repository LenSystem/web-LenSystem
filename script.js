/**
 * LenSystem — script.js
 * Interacciones del sitio: menú móvil, sección activa, scroll suave,
 * copiado de correo, validación y envío directo por WhatsApp o correo,
 * modal de aviso de privacidad y año automático en el pie de página.
 */

(function () {
  "use strict";

  const CONTACT_EMAIL = "leninvalle504@gmail.com";
  const WHATSAPP_NUMBER = "50495147692";

  document.documentElement.classList.add("js-ready");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Año dinámico en el copyright
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Sombra del encabezado al hacer scroll
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     Menú de navegación móvil
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(isOpen) {
    if (!navToggle || !mainNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
    mainNav.classList.toggle("is-open", isOpen);
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!open);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        header &&
        navToggle.getAttribute("aria-expanded") === "true" &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Resaltado de la sección visible en el menú
     ------------------------------------------------------------------------ */
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  if ("IntersectionObserver" in window && sections.length > 0 && navLinks.length > 0) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === activeId;
            link.classList.toggle("is-active", isActive);
            if (isActive) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => activeObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Aparición sutil de tarjetas al hacer scroll
     ------------------------------------------------------------------------ */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));

  if (revealItems.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const index = revealItems.indexOf(entry.target);
            entry.target.style.transitionDelay = `${Math.min((index % 4) * 55, 165)}ms`;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );

      revealItems.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     Botón para copiar correo electrónico
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-email-btn");

  if (copyBtn) {
    let resetTimer = null;

    copyBtn.addEventListener("click", async () => {
      const text = copyBtn.getAttribute("data-copy") || CONTACT_EMAIL;

      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const temp = document.createElement("input");
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }

      copyBtn.textContent = "Copiado";
      copyBtn.setAttribute("aria-label", "Correo electrónico copiado");

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyBtn.textContent = "Copiar";
        copyBtn.setAttribute("aria-label", "Copiar correo electrónico");
      }, 2200);
    });
  }

  /* ------------------------------------------------------------------------
     Formulario de contacto con validación y envío real (WhatsApp / Correo)
     Si en el futuro conectas un servidor o Formspree, puedes reemplazar
     el bloque de confirmación por un fetch() POST.
     ------------------------------------------------------------------------ */
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const serviceInput = document.getElementById("contact-service");
  const messageInput = document.getElementById("contact-message");
  const privacyCheckbox = document.getElementById("contact-privacy");
  const charCounter = document.getElementById("char-counter");
  const statusEl = document.getElementById("form-status");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) errorEl.textContent = message;
    if (input) {
      if (message) {
        input.setAttribute("aria-invalid", "true");
      } else {
        input.removeAttribute("aria-invalid");
      }
    }
  }

  function clearStatus() {
    if (!statusEl) return;
    statusEl.hidden = true;
    statusEl.className = "form-status";
    statusEl.replaceChildren();
  }

  function validateForm() {
    let valid = true;
    let firstInvalid = null;

    if (!nameInput || nameInput.value.trim().length < 2) {
      setFieldError(nameInput, "error-name", "Ingresa tu nombre completo.");
      valid = false;
      firstInvalid = firstInvalid || nameInput;
    } else {
      setFieldError(nameInput, "error-name", "");
    }

    if (!emailInput || !emailPattern.test(emailInput.value.trim())) {
      setFieldError(emailInput, "error-email", "Ingresa un correo electrónico válido.");
      valid = false;
      firstInvalid = firstInvalid || emailInput;
    } else {
      setFieldError(emailInput, "error-email", "");
    }

    if (!messageInput || messageInput.value.trim().length < 10) {
      setFieldError(
        messageInput,
        "error-message",
        "Describe tu solicitud con al menos 10 caracteres."
      );
      valid = false;
      firstInvalid = firstInvalid || messageInput;
    } else {
      setFieldError(messageInput, "error-message", "");
    }

    if (privacyCheckbox && !privacyCheckbox.checked) {
      setFieldError(
        privacyCheckbox,
        "error-privacy",
        "Marca esta casilla para aceptar el aviso de privacidad."
      );
      valid = false;
      firstInvalid = firstInvalid || privacyCheckbox;
    } else {
      setFieldError(privacyCheckbox, "error-privacy", "");
    }

    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  if (messageInput && charCounter) {
    const updateCounter = () => {
      const max = messageInput.getAttribute("maxlength") || "1000";
      charCounter.textContent = `${messageInput.value.length} / ${max}`;
    };
    messageInput.addEventListener("input", updateCounter);
    updateCounter();
  }

  if (form) {
    [
      { el: nameInput, errorId: "error-name", event: "input" },
      { el: emailInput, errorId: "error-email", event: "input" },
      { el: messageInput, errorId: "error-message", event: "input" },
      { el: privacyCheckbox, errorId: "error-privacy", event: "change" },
    ].forEach(({ el, errorId, event }) => {
      if (!el) return;
      el.addEventListener(event, () => {
        setFieldError(el, errorId, "");
        if (statusEl && !statusEl.hidden) clearStatus();
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearStatus();

      if (!validateForm() || !statusEl) return;

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const service = serviceInput ? serviceInput.value : "Consulta general";
      const message = messageInput.value.trim();

      const composedText = [
        "Hola LenSystem, solicito información sobre sus servicios.",
        "",
        `Nombre: ${name}`,
        `Correo: ${email}`,
        `Servicio: ${service}`,
        `Mensaje: ${message}`,
      ].join("\n");

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(composedText)}`;
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `Consulta web — ${service}`
      )}&body=${encodeURIComponent(composedText)}`;

      const textNode = document.createElement("p");
      textNode.textContent = `Listo, ${name}. Tu consulta ha sido preparada. Elige cómo deseas enviarla directamente:`;

      const actions = document.createElement("div");
      actions.className = "status-actions";

      const waLink = document.createElement("a");
      waLink.href = whatsappUrl;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.className = "btn btn-whatsapp btn-sm";
      waLink.textContent = "Enviar por WhatsApp";

      const mailLink = document.createElement("a");
      mailLink.href = mailtoUrl;
      mailLink.className = "btn btn-secondary btn-sm";
      mailLink.textContent = "Enviar por correo";

      actions.append(waLink, mailLink);

      statusEl.className = "form-status is-success";
      statusEl.replaceChildren(textNode, actions);
      statusEl.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     Modal de aviso de privacidad (<dialog>)
     ------------------------------------------------------------------------ */
  const privacyDialog = document.getElementById("privacy-dialog");
  const openTriggers = [
    document.getElementById("open-privacy-footer"),
    document.getElementById("open-privacy-from-form"),
  ].filter(Boolean);
  const closeBtn = document.getElementById("close-privacy-dialog");
  const acceptBtn = document.getElementById("accept-privacy-dialog");

  if (privacyDialog && typeof privacyDialog.showModal === "function") {
    openTriggers.forEach((btn) => {
      btn.addEventListener("click", () => privacyDialog.showModal());
    });

    if (closeBtn) closeBtn.addEventListener("click", () => privacyDialog.close());
    if (acceptBtn) acceptBtn.addEventListener("click", () => privacyDialog.close());

    privacyDialog.addEventListener("click", (event) => {
      const rect = privacyDialog.getBoundingClientRect();
      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;
      if (outside) privacyDialog.close();
    });
  }
})();
