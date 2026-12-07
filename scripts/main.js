// ---------------------------------------------------------------------------
// Translations (Spanish / English)
// Every element with data-i18n="key" gets its text from here.
// Spanish text is also written directly in index.html as the default.
// ---------------------------------------------------------------------------
const translations = {
  es: {
    "nav.about": "Nosotros",
    "nav.services": "Servicios",
    "nav.portfolio": "Portafolio",
    "nav.testimonials": "Testimonios",
    "nav.contact": "Contacto",

    "hero.title": "Hacemos realidad tus ideas",
    "hero.tagline": "Tu visión. Nuestra estrategia.",
    "hero.body": "Más de 10 años creando marcas, desde cero hasta su posicionamiento.",
    "hero.cta": "Empecemos tu proyecto",
    "hero.cta2": "Ver servicios",

    "about.title": "Nosotros",
    "about.p1": "NostraLuna es una agencia de branding y producción con más de 10 años de experiencia creando marcas. Acompañamos a emprendedores y empresas en cada etapa: desde la primera idea hasta el posicionamiento de su marca en el mercado.",
    "about.p2": "Unimos estrategia, diseño y producción audiovisual bajo un mismo techo, para que tu marca cuente una historia coherente en cada punto de contacto.",
    "about.stat1": "años creando marcas",
    "about.stat2": "de la idea al posicionamiento",
    "about.stat3": "servicio bilingüe",
    "about.missionTitle": "Nuestra misión",
    "about.mission": "Ayudar a cada marca a encontrar su voz y a llegar más lejos, con estrategia clara y creatividad que conecta.",

    "services.title": "Nuestros Servicios",
    "services.branding.title": "Branding",
    "services.branding.body": "Identidad de marca, logotipo, paleta de colores, tipografía y manual de marca.",
    "services.strategy.title": "Estrategia",
    "services.strategy.body": "Asesoría y consultoría: posicionamiento, público objetivo y plan de comunicación.",
    "services.design.title": "Diseño y Publicidad",
    "services.design.body": "Piezas para redes sociales, campañas, material impreso y publicidad digital.",
    "services.photo.title": "Fotografía",
    "services.photo.body": "Fotografía publicitaria, corporativa y de producto que eleva tu marca.",
    "services.video.title": "Producción de Video",
    "services.video.body": "Reels, videos promocionales y contenido audiovisual de principio a fin.",
    "services.web.title": "Desarrollo Web",
    "services.web.body": "Sitios web modernos, rápidos y adaptados a móviles que representan tu marca.",

    "portfolio.title": "Portafolio",
    "portfolio.intro": "Algunas áreas de nuestro trabajo. Mira más proyectos en nuestro Instagram.",
    "portfolio.brands.title": "Marcas",
    "portfolio.brands.body": "Identidades creadas desde cero para emprendedores y empresas.",
    "portfolio.photo.title": "Fotografía",
    "portfolio.photo.body": "Sesiones de producto, corporativas y artísticas.",
    "portfolio.video.title": "Video",
    "portfolio.video.body": "Reels y producción audiovisual para redes y campañas.",
    "portfolio.cta": "Ver más en Instagram",

    "testimonials.title": "Testimonios",
    "testimonials.t1": "“NostraLuna entendió nuestra visión desde el primer día. Nuestra marca por fin se siente como nosotros.”",
    "testimonials.t1name": "— Cliente, Emprendimiento local",
    "testimonials.t2": "“Las fotos y videos de nuestros productos cambiaron por completo nuestras redes sociales.”",
    "testimonials.t2name": "— Cliente, Marca de productos",
    "testimonials.t3": "“Un equipo creativo, organizado y muy cercano. Totalmente recomendado.”",
    "testimonials.t3name": "— Cliente, Servicios profesionales",

    "contact.title": "Contáctanos",
    "contact.intro": "¿Tienes una idea? Cuéntanos sobre tu proyecto y te responderemos pronto.",
    "contact.email": "Correo electrónico:",
    "contact.phone": "Teléfono:",
    "contact.location": "Ubicación:",
    "contact.locationValue": "Estados Unidos",

    "form.title": "Formulario Nuevos Clientes",
    "form.name": "Nombre",
    "form.email": "Correo electrónico",
    "form.project": "Tipo de proyecto",
    "form.select": "Selecciona una opción",
    "form.other": "Otro",
    "form.message": "Mensaje",
    "form.submit": "Enviar",
    "form.note": "Al enviar se abrirá tu aplicación de correo con el mensaje listo.",
    "form.subject": "Nuevo cliente",

    "footer.tagline": "Brand & Digital Experts",
    "lang.label": "Switch to English",
  },

  en: {
    "nav.about": "About Us",
    "nav.services": "Services",
    "nav.portfolio": "Portfolio",
    "nav.testimonials": "Testimonials",
    "nav.contact": "Contact Us",

    "hero.title": "We bring your ideas to life",
    "hero.tagline": "Your vision. Our strategy.",
    "hero.body": "Over 10 years building brands, from the ground up to market positioning.",
    "hero.cta": "Start your project",
    "hero.cta2": "See services",

    "about.title": "About Us",
    "about.p1": "NostraLuna is a branding and production agency with over 10 years of experience building brands. We guide entrepreneurs and businesses through every stage: from the very first idea to positioning their brand in the market.",
    "about.p2": "We bring strategy, design and audiovisual production under one roof, so your brand tells a consistent story at every touchpoint.",
    "about.stat1": "years building brands",
    "about.stat2": "from idea to positioning",
    "about.stat3": "bilingual service",
    "about.missionTitle": "Our mission",
    "about.mission": "To help every brand find its voice and go further, with clear strategy and creativity that connects.",

    "services.title": "Our Services",
    "services.branding.title": "Branding",
    "services.branding.body": "Brand identity, logo, color palette, typography and brand guidelines.",
    "services.strategy.title": "Strategy",
    "services.strategy.body": "Advising and consulting: positioning, target audience and communication plan.",
    "services.design.title": "Design & Advertising",
    "services.design.body": "Social media content, campaigns, print materials and digital advertising.",
    "services.photo.title": "Photography",
    "services.photo.body": "Advertising, corporate and product photography that elevates your brand.",
    "services.video.title": "Video Production",
    "services.video.body": "Reels, promotional videos and audiovisual content from start to finish.",
    "services.web.title": "Web Development",
    "services.web.body": "Modern, fast, mobile-friendly websites that represent your brand.",

    "portfolio.title": "Portfolio",
    "portfolio.intro": "A few areas of our work. See more projects on our Instagram.",
    "portfolio.brands.title": "Brands",
    "portfolio.brands.body": "Identities built from scratch for entrepreneurs and businesses.",
    "portfolio.photo.title": "Photography",
    "portfolio.photo.body": "Product, corporate and artistic photo sessions.",
    "portfolio.video.title": "Video",
    "portfolio.video.body": "Reels and audiovisual production for social media and campaigns.",
    "portfolio.cta": "See more on Instagram",

    "testimonials.title": "Testimonials",
    "testimonials.t1": "“NostraLuna understood our vision from day one. Our brand finally feels like us.”",
    "testimonials.t1name": "— Client, Local business",
    "testimonials.t2": "“The photos and videos of our products completely transformed our social media.”",
    "testimonials.t2name": "— Client, Product brand",
    "testimonials.t3": "“A creative, organized and very approachable team. Highly recommended.”",
    "testimonials.t3name": "— Client, Professional services",

    "contact.title": "Contact Us",
    "contact.intro": "Have an idea? Tell us about your project and we'll get back to you soon.",
    "contact.email": "Email:",
    "contact.phone": "Phone:",
    "contact.location": "Location:",
    "contact.locationValue": "United States",

    "form.title": "New Client Form",
    "form.name": "Name",
    "form.email": "Email",
    "form.project": "Project type",
    "form.select": "Select an option",
    "form.other": "Other",
    "form.message": "Message",
    "form.submit": "Send",
    "form.note": "Submitting will open your email app with the message ready to send.",
    "form.subject": "New client",

    "footer.tagline": "Brand & Digital Experts",
    "lang.label": "Cambiar a español",
  },
};

const LANG_KEY = "nostraluna-lang";

function getInitialLang() {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved && translations[saved]) return saved;
  // Default: Spanish, unless the visitor's browser is set to English
  return (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
}

let currentLang = getInitialLang();

function setLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const text = dict[el.dataset.i18n];
    if (text !== undefined) el.textContent = text;
  });

  document.documentElement.lang = lang;
  localStorage.setItem(LANG_KEY, lang);

  const toggle = document.querySelector(".lang-toggle");
  toggle.setAttribute("aria-label", dict["lang.label"]);
  toggle.querySelectorAll("[data-lang]").forEach(span => {
    span.classList.toggle("active", span.dataset.lang === lang);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a[href^='#']");
  const navList = document.getElementById("nav-links");
  const menuToggle = document.querySelector(".menu-toggle");

  // --- Language toggle ---
  setLanguage(currentLang);
  document.querySelector(".lang-toggle").addEventListener("click", () => {
    setLanguage(currentLang === "es" ? "en" : "es");
  });

  // --- Mobile menu ---
  menuToggle.addEventListener("click", () => {
    const open = navList.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open);
  });

  // --- Highlight the current section in the nav bar ---
  const highlightNav = () => {
    let current = "";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  };
  window.addEventListener("scroll", highlightNav, { passive: true });
  highlightNav();

  // --- Smooth scroll without adding entries to browser history ---
  navLinks.forEach(link => {
    link.addEventListener("click", event => {
      const target = document.getElementById(link.getAttribute("href").substring(1));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", location.pathname + location.search);
      navList.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Hero buttons also scroll smoothly
  document.querySelectorAll(".hero-buttons a[href^='#']").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      document.querySelector(link.getAttribute("href")).scrollIntoView({ behavior: "smooth" });
    });
  });

  // --- Contact form: GitHub Pages has no backend, so open a pre-filled email ---
  document.getElementById("contact-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = event.target;
    const dict = translations[currentLang];
    const projectSelect = form.project;
    const projectText = projectSelect.options[projectSelect.selectedIndex].text;

    const subject = `${dict["form.subject"]}: ${form.name.value} — ${projectText}`;
    const body =
      `${dict["form.name"]}: ${form.name.value}\n` +
      `${dict["form.email"]}: ${form.email.value}\n` +
      `${dict["form.project"]}: ${projectText}\n\n` +
      `${form.message.value}`;

    window.location.href =
      `mailto:infonostraluna@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  // --- Footer year ---
  document.getElementById("year").textContent = new Date().getFullYear();
});
