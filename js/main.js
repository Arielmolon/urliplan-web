"use strict";

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const navLinks = [...document.querySelectorAll('.main-nav ul a[href^="#"]')];
const menuLinks = [...document.querySelectorAll(".main-nav a")];
const examplesImageButton = document.querySelector(".examples-image-button");
const visualLightbox = document.querySelector(".visual-lightbox");
const visualLightboxImage = visualLightbox?.querySelector("img");
const visualLightboxClose = document.querySelector(".visual-lightbox-close");
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const backToTopButton = document.querySelector(".back-to-top");
const currentYear = document.querySelector("#current-year");

if (examplesImageButton && visualLightbox && visualLightboxClose) {
  examplesImageButton.addEventListener("click", () => {
    visualLightbox.showModal();
    visualLightboxClose.focus();
  });

  visualLightboxClose.addEventListener("click", () => {
    visualLightbox.close();
  });

  visualLightbox.addEventListener("click", (event) => {
    if (event.target === visualLightbox || event.target === visualLightboxImage) {
      visualLightbox.close();
    }
  });

  visualLightbox.addEventListener("close", () => {
    examplesImageButton.focus();
  });
}

document.querySelectorAll("[data-tabs]").forEach((tabSet) => {
  const tabs = [...tabSet.querySelectorAll('[role="tab"]')];
  const panels = [...tabSet.querySelectorAll('[role="tabpanel"]')];

  function activateTab(tab, moveFocus = false) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });

    panels.forEach((panel) => {
      panel.hidden = panel.id !== tab.getAttribute("aria-controls");
    });

    if (moveFocus) tab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex;

      switch (event.key) {
        case "ArrowRight":
          nextIndex = (index + 1) % tabs.length;
          break;
        case "ArrowLeft":
          nextIndex = (index - 1 + tabs.length) % tabs.length;
          break;
        case "Home":
          nextIndex = 0;
          break;
        case "End":
          nextIndex = tabs.length - 1;
          break;
        default:
          return;
      }

      event.preventDefault();
      activateTab(tabs[nextIndex], true);
    });
  });
});

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

function getContactFieldError(field) {
  if (field.type === "checkbox" && !field.checked) {
    return "Debes aceptar la política de privacidad para enviar el formulario.";
  }

  if (!field.value.trim()) {
    if (field.id === "contact-name") return "Escribe tu nombre.";
    if (field.id === "contact-email") return "Introduce tu correo electrónico.";
    if (field.id === "contact-message") return "Cuéntanos qué necesitas.";
  }

  if (field.type === "email" && field.validity.typeMismatch) {
    return "Introduce una dirección de correo electrónico válida.";
  }

  return "";
}

function updateContactFieldError(field) {
  const error = document.querySelector(`#${field.id}-error`);
  const message = getContactFieldError(field);

  if (!error) return !message;

  error.textContent = message;
  error.hidden = !message;
  field.setAttribute("aria-invalid", String(Boolean(message)));
  return !message;
}

function clearContactFieldError(field) {
  const error = document.querySelector(`#${field.id}-error`);
  if (error) {
    error.textContent = "";
    error.hidden = true;
  }
  field.removeAttribute("aria-invalid");
}

function setFormStatus(state, message) {
  formStatus.className = `form-status is-${state}`;
  formStatus.textContent = message;
  formStatus.hidden = false;
}

if (contactForm && formStatus) {
  const requiredContactFields = [...contactForm.querySelectorAll("[required]")];

  contactForm.addEventListener("input", (event) => {
    const field = event.target;
    if (requiredContactFields.includes(field) && field.hasAttribute("aria-invalid")) {
      updateContactFieldError(field);
    }
  });

  contactForm.addEventListener("change", (event) => {
    const field = event.target;
    if (requiredContactFields.includes(field) && field.hasAttribute("aria-invalid")) {
      updateContactFieldError(field);
    }
  });

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const invalidFields = requiredContactFields.filter((field) => !updateContactFieldError(field));
    if (invalidFields.length) {
      setFormStatus("error", "Revisa los campos marcados antes de enviar el formulario.");
      invalidFields[0].focus();
      return;
    }

    const submitButton = contactForm.querySelector('[type="submit"]');
    submitButton.disabled = true;
    setFormStatus("sending", "Enviando tu mensaje…");

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) {
        throw new Error(`El servicio de formularios respondió con el estado ${response.status}.`);
      }

      contactForm.reset();
      requiredContactFields.forEach(clearContactFieldError);
      setFormStatus("success", "Mensaje enviado correctamente. Gracias por contactar con URLIPLAN.");
    } catch (error) {
      console.error("No se pudo enviar el formulario de contacto.", error);
      setFormStatus("error", "No se ha podido enviar el mensaje. Inténtalo de nuevo o escríbenos a proyectos@urliplan.es.");
    } finally {
      submitButton.disabled = false;
    }
  });
}

if (backToTopButton) {
  backToTopButton.addEventListener("click", () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}

function closeMenu() {
  if (!menuToggle || !mainNav) return;

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
  mainNav.classList.remove("is-open");
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    mainNav.classList.toggle("is-open", !isOpen);
  });

  menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      closeMenu();
    }
  });
}

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 16);
  if (backToTopButton) {
    backToTopButton.hidden = window.scrollY < 400;
  }
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

const sections = [...document.querySelectorAll("main section[id]")];
if (sections.length && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visibleEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visibleEntry) return;

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.hash === `#${visibleEntry.target.id}`);
    });
  }, {
    rootMargin: "-30% 0px -55%",
    threshold: [0.1, 0.25, 0.5]
  });

  sections.forEach((section) => sectionObserver.observe(section));
}

const revealSections = [...document.querySelectorAll("main > section")];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (revealSections.length && !reduceMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.05
  });

  revealSections.forEach((section) => {
    section.classList.add("section-reveal");
    revealObserver.observe(section);
  });
}

function animateCounter(element) {
  const target = Number(element.dataset.counter);
  const prefix = element.dataset.prefix || "";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    element.textContent = `${prefix}${target}`;
    return;
  }

  const duration = 1200;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = `${prefix}${Math.round(target * eased)}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

const counterElements = document.querySelectorAll("[data-counter]");
if (counterElements.length && "IntersectionObserver" in window) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.6 });

  counterElements.forEach((counter) => counterObserver.observe(counter));
}
