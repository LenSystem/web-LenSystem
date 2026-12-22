/**
 * ==========================================================================
 * VÉRTICE ESTUDIO — SCRIPT PRINCIPAL (script.js)
 * JavaScript moderno sin dependencias externas ni scripts publicitarios.
 * Funcionalidades:
 *  - Encabezado con estado al hacer scroll
 *  - Menú de navegación móvil accesible
 *  - Resaltado de la sección activa en el menú
 *  - Aparición suave de tarjetas al hacer scroll
 *  - Botón para copiar correo electrónico
 *  - Validación y envío del formulario de contacto
 *  - Modal accesible de aviso de privacidad (<dialog>)
 *  - Año dinámico en el copyright
 * ==========================================================================
 */

(function () {
  "use strict";

  // Marca el documento como listo para JS (evita ocultar elementos sin JS)
  document.documentElement.classList.add("js-ready");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. AÑO DINÁMICO EN EL PIE DE PÁGINA
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. ENCABEZADO STICKY CON BORDE AL HACER SCROLL
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     3. MENÚ DE NAVEGACIÓN MÓVIL ACCESIBLE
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
      const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    // Cerrar menú al seleccionar un enlace
    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    // Cerrar menú al presionar la tecla Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    // Cerrar menú al hacer clic fuera del encabezado
    document.addEventListener("click", (event) => {
      if (
        header &&
        navToggle.getAttribute("aria-expanded") === "true" &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    // Restablecer estado al pasar a escritorio
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. INDICADOR DE SECCIÓN ACTIVA EN EL MENÚ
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
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => activeObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. ANIMACIÓN SUTIL DE APARICIÓN AL HACER SCROLL
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  if (revealElements.length > 0) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const index = revealElements.indexOf(entry.target);
            const delay = Math.min((index % 4) * 70, 210);
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          });
        },
        {
          threshold: 0.14,
          rootMargin: "0px 0px -40px 0px",
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     6. COPIAR CORREO ELECTRÓNICO AL PORTAPAPELES
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-email-btn");

  if (copyBtn) {
    let resetTimer = null;

    copyBtn.addEventListener("click", async () => {
      const value = copyBtn.getAttribute("data-copy");
      if (!value) return;

      try {
        await navigator.clipboard.writeText(value);
      } catch {
        // Respaldo para navegadores antiguos o contextos sin HTTPS
        const tempInput = document.createElement("input");
        tempInput.value = value;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      copyBtn.textContent = "Copiado";
      copyBtn.setAttribute("aria-label", "Correo copiado al portapapeles");

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyBtn.textContent = "Copiar";
        copyBtn.setAttribute("aria-label", "Copiar correo electrónico");
      }, 2200);
    });
  }

  /* ------------------------------------------------------------------------
     7. FORMULARIO DE CONTACTO: VALIDACIÓN Y ENVÍO
     ------------------------------------------------------------------------ */
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");
  const privacyCheckbox = document.getElementById("contact-privacy");
  const charCounter = document.getElementById("char-counter");
  const submitBtn = document.getElementById("contact-submit");
  const statusEl = document.getElementById("form-status");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (errorEl) {
      errorEl.textContent = message;
    }
    if (input) {
      if (message) {
        input.setAttribute("aria-invalid", "true");
      } else {
        input.removeAttribute("aria-invalid");
      }
    }
  }

  function showStatus(type, message) {
    if (!statusEl) return;
    statusEl.hidden = false;
    statusEl.className = `form-status is-${type}`;
    statusEl.textContent = message;
  }

  function hideStatus() {
    if (!statusEl) return;
    statusEl.hidden = true;
    statusEl.textContent = "";
    statusEl.className = "form-status";
  }

  function validateForm() {
    let isValid = true;
    let firstInvalid = null;

    const nameValue = nameInput ? nameInput.value.trim() : "";
    if (nameValue.length < 2) {
      setFieldError(nameInput, "error-name", "Por favor, escribe tu nombre (mínimo 2 caracteres).");
      isValid = false;
      firstInvalid = firstInvalid || nameInput;
    } else {
      setFieldError(nameInput, "error-name", "");
    }

    const emailValue = emailInput ? emailInput.value.trim() : "";
    if (!emailPattern.test(emailValue)) {
      setFieldError(emailInput, "error-email", "Ingresa un correo electrónico válido.");
      isValid = false;
      firstInvalid = firstInvalid || emailInput;
    } else {
      setFieldError(emailInput, "error-email", "");
    }

    const messageValue = messageInput ? messageInput.value.trim() : "";
    if (messageValue.length < 10) {
      setFieldError(
        messageInput,
        "error-message",
        "Cuéntanos un poco más sobre tu proyecto (mínimo 10 caracteres)."
      );
      isValid = false;
      firstInvalid = firstInvalid || messageInput;
    } else {
      setFieldError(messageInput, "error-message", "");
    }

    if (privacyCheckbox && !privacyCheckbox.checked) {
      setFieldError(
        privacyCheckbox,
        "error-privacy",
        "Debes aceptar el aviso de privacidad para enviar el mensaje."
      );
      isValid = false;
      firstInvalid = firstInvalid || privacyCheckbox;
    } else {
      setFieldError(privacyCheckbox, "error-privacy", "");
    }

    if (firstInvalid) {
      firstInvalid.focus();
    }

    return isValid;
  }

  if (messageInput && charCounter) {
    const updateCounter = () => {
      const length = messageInput.value.length;
      const max = messageInput.getAttribute("maxlength") || "1000";
      charCounter.textContent = `${length} / ${max}`;
    };
    messageInput.addEventListener("input", updateCounter);
    updateCounter();
  }

  if (form) {
    // Limpiar error en tiempo real mientras el usuario corrige
    [
      { el: nameInput, errorId: "error-name", event: "input" },
      { el: emailInput, errorId: "error-email", event: "input" },
      { el: messageInput, errorId: "error-message", event: "input" },
      { el: privacyCheckbox, errorId: "error-privacy", event: "change" },
    ].forEach(({ el, errorId, event }) => {
      if (!el) return;
      el.addEventListener(event, () => {
        setFieldError(el, errorId, "");
        if (statusEl && !statusEl.hidden) hideStatus();
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      hideStatus();

      if (!validateForm()) return;

      const labelEl = submitBtn ? submitBtn.querySelector(".btn-label") : null;
      const originalLabel = labelEl ? labelEl.textContent : "Enviar mensaje";

      if (submitBtn) submitBtn.disabled = true;
      if (labelEl) labelEl.textContent = "Enviando...";

      const payload = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim(),
      };

      try {
        /*
         * CONEXIÓN REAL A TU SERVIDOR O SERVICIO DE CORREO:
         * Cuando publiques el sitio, reemplaza la simulación de abajo por:
         *
         * const response = await fetch("https://tu-endpoint.com/contacto", {
         *   method: "POST",
         *   headers: { "Content-Type": "application/json", Accept: "application/json" },
         *   body: JSON.stringify(payload),
         * });
         * if (!response.ok) throw new Error("Error al enviar");
         */
        await new Promise((resolve) => window.setTimeout(resolve, 700));

        form.reset();
        if (charCounter) charCounter.textContent = "0 / 1000";
        showStatus(
          "success",
          `Gracias, ${payload.name}. Tu mensaje ha sido registrado (modo demostración). Te responderemos pronto a ${payload.email}.`
        );
      } catch {
        showStatus(
          "error",
          "No pudimos enviar el mensaje en este momento. Intenta de nuevo o escríbenos directamente a hola@tu-dominio.com."
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (labelEl) labelEl.textContent = originalLabel;
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. MODAL NATIVO DE AVISO DE PRIVACIDAD (<dialog>)
     ------------------------------------------------------------------------ */
  const privacyDialog = document.getElementById("privacy-dialog");
  const privacyOpenButtons = [
    document.getElementById("open-privacy-footer"),
    document.getElementById("open-privacy-from-form"),
  ].filter(Boolean);
  const privacyCloseBtn = document.getElementById("close-privacy-dialog");
  const privacyAcceptBtn = document.getElementById("accept-privacy-dialog");

  if (privacyDialog && typeof privacyDialog.showModal === "function") {
    privacyOpenButtons.forEach((btn) => {
      btn.addEventListener("click", () => privacyDialog.showModal());
    });

    if (privacyCloseBtn) {
      privacyCloseBtn.addEventListener("click", () => privacyDialog.close());
    }

    if (privacyAcceptBtn) {
      privacyAcceptBtn.addEventListener("click", () => privacyDialog.close());
    }

    // Cerrar al hacer clic fuera de la caja del modal
    privacyDialog.addEventListener("click", (event) => {
      const rect = privacyDialog.getBoundingClientRect();
      const clickedOutside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;
      if (clickedOutside) {
        privacyDialog.close();
      }
    });
  }
})();
