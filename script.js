/**
 * LenSystem — script.js
 * Interacciones del sistema: navegación móvil, estado activo al hacer scroll,
 * navegación inteligente desde áreas/servicios al cotizador, copiado de correo
 * y mensaje, validación con envío directo por WhatsApp o correo, modal de
 * aviso de privacidad y año automático en el pie de página.
 */

(function () {
  "use strict";

  const CONTACT_EMAIL = "leninvalle504@gmail.com";
  const WHATSAPP_NUMBER = "50495147692";

  document.documentElement.classList.add("js-ready");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Utilidad segura para copiar al portapapeles
     ------------------------------------------------------------------------ */
  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }
  }

  /* ------------------------------------------------------------------------
     Año dinámico en el pie de página
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Estado visual del encabezado al hacer scroll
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
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Resaltado de la sección activa en la barra de navegación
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
      { rootMargin: "-28% 0px -62% 0px", threshold: 0 }
    );

    sections.forEach((section) => activeObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Resaltado breve al navegar desde el índice del hero a un servicio
     ------------------------------------------------------------------------ */
  const indexLinks = Array.from(document.querySelectorAll("[data-target-card]"));
  let highlightTimer = null;

  indexLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("data-target-card");
      const targetCard = targetId ? document.getElementById(targetId) : null;
      if (!targetCard) return;

      document.querySelectorAll(".service-card.is-highlighted").forEach((card) => {
        card.classList.remove("is-highlighted");
      });

      window.setTimeout(() => {
        targetCard.classList.add("is-highlighted");
        window.clearTimeout(highlightTimer);
        highlightTimer = window.setTimeout(() => {
          targetCard.classList.remove("is-highlighted");
        }, 1600);
      }, prefersReducedMotion ? 0 : 320);
    });
  });

  /* ------------------------------------------------------------------------
     Aparición suave de elementos al hacer scroll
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
            const siblings = Array.from(entry.target.parentElement?.children || []);
            const idx = Math.max(0, siblings.indexOf(entry.target));
            entry.target.style.transitionDelay = `${Math.min(idx * 65, 195)}ms`;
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
     Preselección inteligente de servicio desde las tarjetas al cotizador
     ------------------------------------------------------------------------ */
  const serviceInput = document.getElementById("contact-service");
  const nameInput = document.getElementById("contact-name");
  const contactSection = document.getElementById("contacto");
  const serviceTriggers = Array.from(document.querySelectorAll("[data-select-service]"));
  let prefillTimer = null;

  serviceTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const value = trigger.getAttribute("data-select-service");
      if (serviceInput && value) {
        serviceInput.value = value;
        serviceInput.classList.add("is-prefilled");
        window.clearTimeout(prefillTimer);
        prefillTimer = window.setTimeout(() => {
          serviceInput.classList.remove("is-prefilled");
        }, 1800);
      }

      if (contactSection) {
        contactSection.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }

      if (nameInput) {
        window.setTimeout(() => {
          nameInput.focus({ preventScroll: true });
        }, prefersReducedMotion ? 0 : 480);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Botón para copiar correo electrónico
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-email-btn");

  if (copyBtn) {
    let resetTimer = null;

    copyBtn.addEventListener("click", async () => {
      const text = copyBtn.getAttribute("data-copy") || CONTACT_EMAIL;
      await copyToClipboard(text);

      copyBtn.textContent = "Copiado";
      copyBtn.classList.add("is-copied");
      copyBtn.setAttribute("aria-label", "Correo electrónico copiado");

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyBtn.textContent = "Copiar";
        copyBtn.classList.remove("is-copied");
        copyBtn.setAttribute("aria-label", "Copiar correo electrónico");
      }, 2200);
    });
  }

  /* ------------------------------------------------------------------------
     Formulario de cotización con validación y envío por WhatsApp / Correo / Copiar
     ------------------------------------------------------------------------ */
  const form = document.getElementById("contact-form");
  const emailInput = document.getElementById("contact-email");
  const phoneInput = document.getElementById("contact-phone");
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
      const phone = phoneInput ? phoneInput.value.trim() : "";
      const service = serviceInput ? serviceInput.value : "Consulta general";
      const message = messageInput.value.trim();

      const lines = [
        "Hola LenSystem, solicito información sobre sus servicios.",
        "",
        `Nombre: ${name}`,
        `Correo: ${email}`,
      ];
      if (phone) lines.push(`Teléfono: ${phone}`);
      lines.push(`Servicio: ${service}`, `Detalle: ${message}`);

      const composedText = lines.join("\n");
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(composedText)}`;
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `Cotización web — ${service}`
      )}&body=${encodeURIComponent(composedText)}`;

      const textNode = document.createElement("p");
      textNode.textContent = `Listo, ${name}. Tu solicitud de "${service}" está preparada. Elige cómo deseas enviarla:`;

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

      const copyMsgBtn = document.createElement("button");
      copyMsgBtn.type = "button";
      copyMsgBtn.className = "btn btn-secondary btn-sm";
      copyMsgBtn.textContent = "Copiar mensaje";
      copyMsgBtn.addEventListener("click", async () => {
        await copyToClipboard(composedText);
        copyMsgBtn.textContent = "Mensaje copiado";
        window.setTimeout(() => {
          copyMsgBtn.textContent = "Copiar mensaje";
        }, 2200);
      });

      actions.append(waLink, mailLink, copyMsgBtn);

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
