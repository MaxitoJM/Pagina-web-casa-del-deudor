const DEFAULT_CONFIG = {
  business: {
    name: "Casa del Deudor",
    email: "contacto@casadeldeudor.com",
    phoneDisplay: "+57 300 123 4567",
    phoneLink: "+573001234567",
    whatsappNumber: "573001234567",
    whatsappMessage: "Hola, quiero recibir asesoria legal sobre mi caso.",
    address: "Carrera 15 #93-47, Bogota, Colombia",
    schedule: "Lunes a viernes, 8:00 a.m. - 6:00 p.m.",
  },
  contact: {
    deliveryMode: "emailjs",
    fallbackEmail: "contacto@casadeldeudor.com",
    emailjs: {
      publicKey: "TU_PUBLIC_KEY",
      serviceId: "TU_SERVICE_ID",
      templateId: "TU_TEMPLATE_ID",
    },
  },
};

const CONFIG = mergeConfig(DEFAULT_CONFIG, window.CASA_DEL_DEUDOR_CONFIG || {});

document.addEventListener("DOMContentLoaded", () => {
  applyBusinessData(CONFIG);
  setupMobileMenu();
  setupHeaderAndBackToTop();
  setupRevealAnimations();
  setupContactForm(CONFIG);
  updateFooterYear();
});

function mergeConfig(base, override) {
  return {
    business: { ...base.business, ...(override.business || {}) },
    contact: {
      ...base.contact,
      ...(override.contact || {}),
      emailjs: {
        ...base.contact.emailjs,
        ...((override.contact && override.contact.emailjs) || {}),
      },
    },
  };
}

function applyBusinessData(config) {
  const { business } = config;
  const whatsappUrl = buildWhatsAppUrl(business.whatsappNumber, business.whatsappMessage);

  document.title = `${business.name} | Soluciones legales para deudas y embargos`;

  document.querySelectorAll("[data-company-email]").forEach((node) => {
    node.textContent = business.email;
  });

  document.querySelectorAll("[data-company-email-link]").forEach((node) => {
    node.setAttribute("href", `mailto:${business.email}`);
  });

  document.querySelectorAll("[data-company-phone]").forEach((node) => {
    node.textContent = business.phoneDisplay;
  });

  document.querySelectorAll("[data-company-phone-link]").forEach((node) => {
    node.setAttribute("href", `tel:${business.phoneLink}`);
  });

  document.querySelectorAll("[data-company-address]").forEach((node) => {
    node.textContent = business.address;
  });

  document.querySelectorAll("[data-company-schedule]").forEach((node) => {
    node.textContent = business.schedule;
  });

  document.querySelectorAll("[data-whatsapp-link]").forEach((node) => {
    node.setAttribute("href", whatsappUrl);
  });
}

function buildWhatsAppUrl(number, message) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function setupMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");

  if (!toggle || !nav) {
    return;
  }

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    });
  });
}

function setupHeaderAndBackToTop() {
  const header = document.querySelector(".site-header");
  const backToTopButton = document.getElementById("backToTop");

  const onScroll = () => {
    const isScrolled = window.scrollY > 24;
    const shouldShowBackToTop = window.scrollY > 520;

    header?.classList.toggle("is-scrolled", isScrolled);
    backToTopButton?.classList.toggle("is-visible", shouldShowBackToTop);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTopButton?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupRevealAnimations() {
  const revealItems = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function setupContactForm(config) {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  if (!form || !status) {
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const validation = validateForm(payload);

    clearErrors(form);
    setStatus(status, "");

    if (!validation.isValid) {
      renderErrors(form, validation.errors);
      setStatus(status, "Revisa los campos marcados antes de enviar tu solicitud.", "error");
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton?.setAttribute("disabled", "disabled");
    submitButton?.setAttribute("aria-busy", "true");
    setStatus(status, "Enviando solicitud...", "");

    try {
      await submitContactForm(payload, config);
      form.reset();
      setStatus(status, "Tu solicitud fue enviada correctamente. Te contactaremos pronto.", "success");
    } catch (error) {
      setStatus(
        status,
        error instanceof Error ? error.message : "No fue posible enviar la solicitud en este momento.",
        "error"
      );
    } finally {
      submitButton?.removeAttribute("disabled");
      submitButton?.removeAttribute("aria-busy");
    }
  });
}

function validateForm(values) {
  const errors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = String(values.phone || "").replace(/\D/g, "");

  if (!String(values.name || "").trim()) {
    errors.name = "Ingresa tu nombre completo.";
  }

  if (phoneDigits.length < 7) {
    errors.phone = "Ingresa un telefono valido.";
  }

  if (!emailPattern.test(String(values.email || "").trim())) {
    errors.email = "Ingresa un correo electronico valido.";
  }

  if (!String(values.subject || "").trim()) {
    errors.subject = "Indica el asunto de tu consulta.";
  }

  if (String(values.message || "").trim().length < 20) {
    errors.message = "Cuentanos un poco mas sobre tu caso.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

function clearErrors(form) {
  form.querySelectorAll("[aria-invalid='true']").forEach((field) => {
    field.removeAttribute("aria-invalid");
  });

  form.querySelectorAll(".field-error").forEach((node) => {
    node.textContent = "";
  });
}

function renderErrors(form, errors) {
  Object.entries(errors).forEach(([fieldName, message]) => {
    const field = form.querySelector(`[name="${fieldName}"]`);
    const errorNode = form.querySelector(`[data-error-for="${fieldName}"]`);

    field?.setAttribute("aria-invalid", "true");
    if (errorNode) {
      errorNode.textContent = message;
    }
  });
}

function setStatus(node, message, variant = "") {
  node.textContent = message;
  node.classList.remove("is-success", "is-error");

  if (variant === "success") {
    node.classList.add("is-success");
  }

  if (variant === "error") {
    node.classList.add("is-error");
  }
}

async function submitContactForm(values, config) {
  const mode = String(config.contact.deliveryMode || "emailjs").toLowerCase();

  if (mode === "mailto") {
    openMailto(values, config);
    return;
  }

  if (!isEmailJsConfigured(config.contact.emailjs)) {
    throw new Error(
      "Configura EmailJS en assets/js/config.js antes de usar el envio real del formulario."
    );
  }

  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      service_id: config.contact.emailjs.serviceId,
      template_id: config.contact.emailjs.templateId,
      user_id: config.contact.emailjs.publicKey,
      template_params: {
        from_name: values.name,
        from_phone: values.phone,
        reply_to: values.email,
        subject: values.subject,
        message: values.message,
        to_email: config.contact.fallbackEmail,
      },
    }),
  });

  if (!response.ok) {
    throw new Error(
      "No pudimos enviar el formulario. Verifica las credenciales de EmailJS o intenta nuevamente."
    );
  }
}

function isEmailJsConfigured(emailJsConfig) {
  return Object.values(emailJsConfig).every((value) => {
    const normalized = String(value || "").trim();
    return normalized && !normalized.startsWith("TU_");
  });
}

function openMailto(values, config) {
  const subject = encodeURIComponent(`[Formulario web] ${values.subject}`);
  const body = encodeURIComponent(
    [
      `Nombre: ${values.name}`,
      `Telefono: ${values.phone}`,
      `Correo: ${values.email}`,
      "",
      values.message,
    ].join("\n")
  );

  window.location.href = `mailto:${config.contact.fallbackEmail}?subject=${subject}&body=${body}`;
}

function updateFooterYear() {
  const yearNode = document.getElementById("currentYear");
  if (yearNode) {
    yearNode.textContent = String(new Date().getFullYear());
  }
}
