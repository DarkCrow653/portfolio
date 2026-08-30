/* ═══════════════════════════════════════════════════════════════
   Richard.dev — Portfolio interactions & bilingual content
   ═══════════════════════════════════════════════════════════════ */

const translations = {
  es: {
    "nav.home":"Inicio","nav.services":"Servicios","nav.projects":"Proyectos","nav.skills":"Habilidades",
    "nav.about":"Sobre mí","nav.certifications":"Certificaciones","nav.contact":"Contacto",

    "hero.available":"Disponible para proyectos","hero.location":"La Habana · Remote",
    "hero.eyebrow":"Desarrollo estratégico para marcas y negocios",
    "hero.title":"Convierto ideas en <em>experiencias</em> que generan resultados.",
    "hero.copy":"Diseño y desarrollo soluciones web <strong>escalables, rápidas y enfocadas en crecimiento real</strong>. Desde landing pages que convierten hasta plataformas full-stack listas para producción.",
    "hero.cta":"<i class='bx bx-send'></i> Solicitar propuesta",
    "hero.projects":"<i class='bx bx-briefcase'></i> Ver proyectos",
    "hero.fullstack":"Full Stack Dev",

    "trust.projects":"Proyectos entregados","trust.clients":"Clientes satisfechos",
    "trust.production":"Proyectos en producción","trust.stack":"Stack siempre actualizado",

    "services.tag":"Servicios","services.title":"Lo que puedo construir<br>para tu negocio",
    "services.sub":"No solo escribo código — resuelvo problemas de negocio con tecnología. Cada proyecto tiene un objetivo claro: ayudarte a vender, posicionarte o escalar.",
    "services.landing.title":"Landing Pages & Sitios Corporativos",
    "services.landing.desc":"Páginas diseñadas para convertir visitantes en clientes. Rápidas, responsivas y con un diseño que transmite credibilidad desde el primer segundo.",
    "services.fullstack.title":"Aplicaciones Web Full Stack",
    "services.fullstack.desc":"Plataformas completas con panel admin, autenticación segura, gestión de datos y APIs REST. Desde la base de datos hasta la interfaz de usuario.",
    "services.dashboard.title":"Dashboards & Automatización",
    "services.dashboard.desc":"Herramientas de gestión en Excel o web con automatización real. Reportes automáticos, KPIs dinámicos y flujos sin intervención manual.",
    "services.admin.title":"Plataformas con Panel Admin",
    "services.admin.desc":"Sistemas con login seguro, gestión de inventario, subida de imágenes, filtros de búsqueda y todo lo que necesitas para operar tu negocio desde la web.",
    "tags.editorial":"Diseño editorial","tags.excelAdvanced":"Excel avanzado",

    "filters.all":"Todos","filters.saas":"SaaS","filters.fullstack":"Full Stack",
    "filters.flask":"Flask / Backend","filters.web":"Frontend","filters.tools":"Herramientas",
    "projects.title":"Casos que demuestran impacto",
    "projects.sub":"No solo desarrollo sitios. Construyo herramientas que ayudan a vender, posicionar y escalar negocios reales.",
    "projects.featured":"Proyecto Destacado","projects.live":"<i class='bx bx-link-external'></i> Live Demo",
    "projects.github":"<i class='bx bxl-github'></i> GitHub","projects.more":"Saber más",
    "clinicflow.result":"<i class='bx bx-trending-up'></i> SaaS funcional en producción",
    "clinicflow.desc":"Plataforma SaaS moderna para simplificar la gestión de clínicas dentales. Unifica pacientes, citas, historial clínico, odontograma, planes de tratamiento, presupuestos, pagos y seguimiento financiero en una sola plataforma.",
    "billora.status":"En desarrollo","billora.result":"<i class='bx bx-receipt'></i> Facturación y gestión comercial",
    "billora.desc":"Plataforma de facturación enfocada en pequeños negocios y profesionales independientes, con gestión de clientes, productos, facturas y generación de documentos.",
    "project.volt.result":"<i class='bx bx-trending-up'></i> Producción · Full Stack completo",
    "project.volt.desc":"Plataforma de producción para concesionaria de triciclos eléctricos. Panel admin, catálogo con filtros, gestión de pedidos, imágenes en Cloudinary, JWT con refresh tokens y PWA instalable.",
    "project.auto.result":"<i class='bx bx-trending-up'></i> Panel admin + catálogo completo",
    "project.auto.desc":"Plataforma de concesionaria con catálogo de vehículos, panel admin con login seguro, gestión de inventario, filtros de búsqueda y subida de imágenes.",
    "project.vista.result":"<i class='bx bx-trending-up'></i> Captura y gestión de leads",
    "project.vista.desc":"Landing inmobiliaria con backend Flask para captura y gestión de leads. API REST, validaciones server-side y dashboard de prospectos.",
    "project.terra.result":"<i class='bx bx-trending-up'></i> Cotizador + simulador hipotecario",
    "project.terra.desc":"Sitio premium con cotizador dinámico, simulador hipotecario, catálogo filtrable, tour virtual 360° y captación de leads. 100% Vanilla JS con arquitectura OOP.",
    "project.arken.result":"<i class='bx bx-trending-up'></i> Diseño de lujo · Conversión editorial",
    "project.arken.desc":"Landing de lujo para proyecto inmobiliario exclusivo. Diseño editorial dark, tipografía premium, animaciones de scroll y galería interactiva.",
    "project.dashboard.result":"<i class='bx bx-trending-up'></i> Sin costos de licencias externas",
    "project.dashboard.desc":"Sistema de gestión completo en Excel con Google Apps Script: reportes automáticos, KPIs dinámicos y automatización de flujos sin necesidad de herramientas externas.",
    "project.mudra.result":"<i class='bx bx-trending-up'></i> Diseño editorial · Totalmente responsivo",
    "project.mudra.desc":"Portfolio profesional para modelo de moda con diseño editorial dark, efecto de tipeo, navegación sticky con blur y secciones de servicios, logros y contacto.",
    "project.volt.tag":"Next.js · Express · PostgreSQL · Prisma · 2026",
    "project.auto.tag":"Flask · Python · SQLite · 2024","project.vista.tag":"Flask · SQLAlchemy · API REST · 2024",
    "project.terra.tag":"HTML · CSS · Vanilla JS · 2024","project.arken.tag":"Frontend Premium · 2024",
    "project.dashboard.tag":"Excel · Apps Script · 2023","project.mudra.tag":"HTML · CSS · Vanilla JS · 2026",

    "skills.tag":"Stack","skills.title":"Tecnologías que domino","skills.tools":"Herramientas & Entorno",
    "certifications.tag":"Certificaciones","certifications.title":"IBM SkillsBuild",
    "certifications.sub":"Aprendizaje continuo y desarrollo profesional.",
    "certificates.issued28":"Emitido: 28 de agosto de 2026","certificates.issued23":"Emitido: 23 de agosto de 2026",
    "certificates.verify":"<i class='bx bx-badge-check'></i> Verificar credencial",

    "about.tag":"Sobre mí","about.title":"Código limpio,<br>resultados reales",
    "about.p1":"Soy desarrollador Full Stack con casi <strong>4 años de experiencia</strong> construyendo aplicaciones web y productos digitales. Trabajo tanto en frontend como en backend, cubriendo todo el ciclo de desarrollo: desde interfaces hasta lógica de negocio, APIs, bases de datos y autenticación.",
    "about.p2":"Me interesan especialmente los <strong>productos SaaS</strong>, la automatización de negocios y las tecnologías emergentes de IA. Disfruto trabajar en proyectos reales que resuelven problemas concretos y sigo mejorando mis habilidades mediante desarrollo práctico y certificaciones profesionales.",
    "about.p3":"Mi enfoque actual combina el desarrollo web moderno con <strong>Generative AI</strong> para construir productos digitales más inteligentes y útiles.",
    "about.name":"Nombre","about.email":"Email","about.location":"Ubicación","about.availability":"Disponibilidad",
    "about.languages":"Idiomas","about.specialty":"Especialidad","about.locationValue":"La Habana, Cuba",
    "about.availabilityValue":"Freelance · Remote","about.languagesValue":"Español · Inglés","about.cta":"<i class='bx bx-send'></i> Hablemos de tu proyecto",

    "stats.projects":"Proyectos entregados","stats.clients":"Clientes satisfechos","stats.stacks":"Stacks dominados","stats.commitment":"Compromiso con el resultado",

    "contact.tag":"Contacto","contact.title":"¿Tu negocio necesita una web que realmente trabaje para ti?",
    "contact.copy":"Hablemos sobre cómo convertir tu presencia digital en una <strong style='color:var(--white)'>ventaja competitiva real</strong>. Sin rodeos, directo al punto.",
    "contact.whatsapp":"WhatsApp — respuesta rápida","contact.linkedin":"LinkedIn — conectemos","contact.github":"GitHub — ve mi código",
    "form.name":"Nombre","form.namePlaceholder":"Tu nombre","form.email":"Email","form.emailPlaceholder":"tu@email.com",
    "form.subject":"¿Qué necesitas?","form.subjectPlaceholder":"Landing page, plataforma web, dashboard...",
    "form.message":"Cuéntame más","form.messagePlaceholder":"Describe tu proyecto, tu negocio y qué problema quieres resolver...",
    "form.submit":"Agendar conversación","footer.copy":"© 2026 Richard Acosta — Full Stack Developer · Soluciones que generan resultados"
  },

  en: {
    "nav.home":"Home","nav.services":"Services","nav.projects":"Projects","nav.skills":"Habilidades",
    "nav.about":"About","nav.certifications":"Certifications","nav.contact":"Contact",

    "hero.available":"Available for projects","hero.location":"Havana · Remote",
    "hero.eyebrow":"Strategic development for brands and businesses",
    "hero.title":"I turn ideas into <em>experiences</em> that deliver results.",
    "hero.copy":"I design and develop <strong>scalable, fast and growth-focused web solutions</strong>. From conversion-driven landing pages to production-ready full-stack platforms.",
    "hero.cta":"<i class='bx bx-send'></i> Request a proposal",
    "hero.projects":"<i class='bx bx-briefcase'></i> View projects",
    "hero.fullstack":"Full Stack Dev",

    "trust.projects":"Projects delivered","trust.clients":"Satisfied clients",
    "trust.production":"Projects in production","trust.stack":"Always up-to-date stack",

    "services.tag":"Services","services.title":"What I can build<br>for your business",
    "services.sub":"I don't just write code — I solve business problems with technology. Every project has a clear goal: helping you sell, position or scale.",
    "services.landing.title":"Landing Pages & Corporate Websites",
    "services.landing.desc":"Pages designed to turn visitors into customers. Fast, responsive and built to communicate credibility from the first second.",
    "services.fullstack.title":"Full Stack Web Applications",
    "services.fullstack.desc":"Complete platforms with admin panels, secure authentication, data management and REST APIs — from the database to the user interface.",
    "services.dashboard.title":"Dashboards & Automation",
    "services.dashboard.desc":"Excel or web management tools with real automation, automated reports, dynamic KPIs and workflows that reduce manual work.",
    "services.admin.title":"Admin Panel Platforms",
    "services.admin.desc":"Systems with secure login, inventory management, image uploads, search filters and everything needed to operate your business from the web.",
    "tags.editorial":"Editorial Design","tags.excelAdvanced":"Advanced Excel",

    "filters.all":"All","filters.saas":"SaaS","filters.fullstack":"Full Stack",
    "filters.flask":"Flask / Backend","filters.web":"Frontend","filters.tools":"Tools",
    "projects.title":"Projects that demonstrate impact",
    "projects.sub":"I don't just build websites. I build tools that help real businesses sell, position and scale.",
    "projects.featured":"Featured Project","projects.live":"<i class='bx bx-link-external'></i> Live Demo",
    "projects.github":"<i class='bx bxl-github'></i> GitHub","projects.more":"Learn more",
    "clinicflow.result":"<i class='bx bx-trending-up'></i> Production-ready SaaS",
    "clinicflow.desc":"A modern SaaS platform designed to simplify dental clinic management. It brings patients, appointments, clinical history, dental charts, treatment plans, budgets, payments and financial tracking into one platform.",
    "billora.status":"In development","billora.result":"<i class='bx bx-receipt'></i> Billing & commercial management",
    "billora.desc":"A billing platform focused on small businesses and independent professionals, with customer, product and invoice management and document generation.",
    "project.volt.result":"<i class='bx bx-trending-up'></i> Production · Full Stack",
    "project.volt.desc":"Production platform for an electric tricycle dealership. Admin panel, filterable catalog, order management, Cloudinary images, JWT refresh tokens and installable PWA.",
    "project.auto.result":"<i class='bx bx-trending-up'></i> Admin panel + complete catalog",
    "project.auto.desc":"Dealership platform with vehicle catalog, secure admin login, inventory management, search filters and image uploads.",
    "project.vista.result":"<i class='bx bx-trending-up'></i> Lead capture & management",
    "project.vista.desc":"Real estate landing page with a Flask backend for lead capture and management, REST API, server-side validation and prospect dashboard.",
    "project.terra.result":"<i class='bx bx-trending-up'></i> Quote builder + mortgage simulator",
    "project.terra.desc":"Premium site with dynamic quote builder, mortgage simulator, filterable catalog, 360° virtual tour and lead capture. 100% Vanilla JS with OOP architecture.",
    "project.arken.result":"<i class='bx bx-trending-up'></i> Luxury design · Editorial conversion",
    "project.arken.desc":"Luxury landing page for an exclusive real estate project, with dark editorial design, premium typography, scroll animations and interactive gallery.",
    "project.dashboard.result":"<i class='bx bx-trending-up'></i> No external license costs",
    "project.dashboard.desc":"Complete Excel management system with Google Apps Script: automated reports, dynamic KPIs and workflow automation without external tools.",
    "project.mudra.result":"<i class='bx bx-trending-up'></i> Editorial design · Fully responsive",
    "project.mudra.desc":"Professional fashion model portfolio with dark editorial design, typing effect, sticky navigation with blur, services, achievements and contact sections.",
    "project.volt.tag":"Next.js · Express · PostgreSQL · Prisma · 2026",
    "project.auto.tag":"Flask · Python · SQLite · 2024","project.vista.tag":"Flask · SQLAlchemy · REST API · 2024",
    "project.terra.tag":"HTML · CSS · Vanilla JS · 2024","project.arken.tag":"Premium Frontend · 2024",
    "project.dashboard.tag":"Excel · Apps Script · 2023","project.mudra.tag":"HTML · CSS · Vanilla JS · 2026",

    "skills.tag":"Stack","skills.title":"Technologies I work with","skills.tools":"Tools & Environment",
    "certifications.tag":"Certifications","certifications.title":"IBM SkillsBuild",
    "certifications.sub":"Continuous learning and professional development.",
    "certificates.issued28":"Issued: August 28, 2026","certificates.issued23":"Issued: August 23, 2026",
    "certificates.verify":"<i class='bx bx-badge-check'></i> Verify Credential",

    "about.tag":"About","about.title":"Clean code,<br>real results",
    "about.p1":"I'm a Full Stack Developer with nearly <strong>4 years of experience</strong> building web applications and digital products. I work across frontend and backend, covering the full development cycle from interfaces to business logic, APIs, databases and authentication.",
    "about.p2":"I'm particularly interested in <strong>SaaS products</strong>, business automation and emerging AI technologies. I enjoy working on real-world projects that solve concrete problems and continuously improving through hands-on development and professional certifications.",
    "about.p3":"My current focus combines modern web development with <strong>Generative AI</strong> to build smarter and more useful digital products.",
    "about.name":"Name","about.email":"Email","about.location":"Location","about.availability":"Availability",
    "about.languages":"Languages","about.specialty":"Specialty","about.locationValue":"Havana, Cuba",
    "about.availabilityValue":"Freelance · Remote","about.languagesValue":"Spanish · English","about.cta":"<i class='bx bx-send'></i> Let's talk about your project",

    "stats.projects":"Projects delivered","stats.clients":"Satisfied clients","stats.stacks":"Stacks mastered","stats.commitment":"Commitment to results",

    "contact.tag":"Contact","contact.title":"Does your business need a website that actually works for you?",
    "contact.copy":"Let's talk about turning your digital presence into a <strong style='color:var(--white)'>real competitive advantage</strong>. Straight to the point.",
    "contact.whatsapp":"WhatsApp — quick response","contact.linkedin":"LinkedIn — let's connect","contact.github":"GitHub — view my code",
    "form.name":"Name","form.namePlaceholder":"Your name","form.email":"Email","form.emailPlaceholder":"you@email.com",
    "form.subject":"What do you need?","form.subjectPlaceholder":"Landing page, web platform, dashboard...",
    "form.message":"Tell me more","form.messagePlaceholder":"Describe your project, your business and the problem you want to solve...",
    "form.submit":"Start a conversation","footer.copy":"© 2026 Richard Acosta — Full Stack Developer · Solutions that deliver results"
  }
};

const typedPhrases = {
  es: [
    'Creo experiencias web que convierten visitantes en clientes.',
    'Desarrollo soluciones digitales para negocios en crecimiento.',
    'Transformo ideas en productos escalables y rentables.',
    'Full Stack: Flask · Next.js · PostgreSQL · TypeScript.',
    'Diseño tecnología con impacto real.'
  ],
  en: [
    'I build web experiences that turn visitors into customers.',
    'I develop digital solutions for growing businesses.',
    'I turn ideas into scalable and valuable products.',
    'Full Stack: Flask · Next.js · PostgreSQL · TypeScript.',
    'I build technology with real-world impact.'
  ]
};

let currentLanguage = localStorage.getItem('portfolio-language') || 'es';

function t(key) {
  return (translations[currentLanguage] && translations[currentLanguage][key]) || key;
}

function applyLanguage(lang) {
  currentLanguage = lang === 'en' ? 'en' : 'es';
  localStorage.setItem('portfolio-language', currentLanguage);
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.innerHTML = t(el.dataset.i18n);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLanguage);
  });

  // Restart typing effect in the selected language.
  clearTimeout(typeTimer);
  pi = 0; ci = 0; del = false;
  if (typedEl) {
    typedEl.innerHTML = '<span class="typed-cursor"></span>';
    typeTimer = setTimeout(type, 100);
  }
}

/* ── Loader */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader')?.classList.add('hide'), 1800);
});

/* ── Particles */
const pc = document.getElementById('particles');
if (pc) {
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 14) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.width = p.style.height = (2 + Math.random() * 3) + 'px';
    pc.appendChild(p);
  }
}

/* ── Typing effect */
let pi = 0, ci = 0, del = false;
let typeTimer = null;
const typedEl = document.getElementById('typedText');

function type() {
  if (!typedEl) return;
  const phrases = typedPhrases[currentLanguage];
  const cur = phrases[pi];
  const cursor = '<span class="typed-cursor"></span>';

  if (!del) {
    ci++;
    typedEl.innerHTML = cur.substring(0, ci) + cursor;
    if (ci === cur.length) {
      del = true;
      typeTimer = setTimeout(type, 1800);
      return;
    }
  } else {
    ci--;
    typedEl.innerHTML = cur.substring(0, Math.max(ci, 0)) + cursor;
    if (ci < 0) {
      del = false;
      ci = 0;
      pi = (pi + 1) % phrases.length;
    }
  }
  typeTimer = setTimeout(type, del ? 35 : 65);
}

/* ── Scroll reveal + skill bars */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      const bar = e.target.querySelector('.skill-fill');
      if (bar) bar.style.width = bar.dataset.pct + '%';
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => obs.observe(el));

/* ── Project filters */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.cat === filter) ? '' : 'none';
    });
  });
});

/* ── Mobile menu */
const menuIcon = document.getElementById('menuIcon');
const navMenu = document.getElementById('navMenu');

menuIcon?.addEventListener('click', () => navMenu?.classList.toggle('open'));
document.querySelectorAll('#navMenu a').forEach(link => {
  link.addEventListener('click', () => navMenu?.classList.remove('open'));
});

/* ── Language switcher */
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

/* ── Active navigation */
window.addEventListener('scroll', () => {
  let cur = '';
  ['home','services','projects','skills','certifications','about','contact'].forEach(id => {
    const section = document.getElementById(id);
    if (section && window.scrollY >= section.offsetTop - 220) cur = id;
  });
  document.querySelectorAll('nav ul li a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
});

/* ── Contact form */
async function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const msg = document.getElementById('formMsg');
  const form = e.target;
  const orig = btn.innerHTML;
  const FORMSPREE_ID = 'xeepolqp';

  btn.innerHTML = currentLanguage === 'en'
    ? '<i class="bx bx-loader-alt bx-spin"></i> Sending...'
    : '<i class="bx bx-loader-alt bx-spin"></i> Enviando...';
  btn.disabled = true;

  try {
    const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });

    if (res.ok) {
      msg.style.cssText = 'display:block;background:rgba(63,185,80,.12);border:1px solid rgba(63,185,80,.3);color:#3FB950;padding:.7rem 1rem;border-radius:8px;font-size:.9rem;font-weight:600;margin-bottom:.5rem';
      msg.innerHTML = currentLanguage === 'en'
        ? '<i class="bx bx-check-circle"></i> Message sent! I will get back to you soon.'
        : '<i class="bx bx-check-circle"></i> ¡Mensaje enviado! Te responderé pronto.';
      btn.innerHTML = currentLanguage === 'en'
        ? '<i class="bx bx-check-circle"></i> Sent!'
        : '<i class="bx bx-check-circle"></i> ¡Enviado!';
      btn.style.background = '#3FB950';
      form.reset();

      setTimeout(() => {
        msg.style.display = 'none';
        btn.innerHTML = t('form.submit');
        btn.style.background = '';
        btn.disabled = false;
      }, 5000);
    } else {
      throw new Error();
    }
  } catch {
    msg.style.cssText = 'display:block;background:rgba(248,81,73,.1);border:1px solid rgba(248,81,73,.3);color:#f85149;padding:.7rem 1rem;border-radius:8px;font-size:.9rem;font-weight:600;margin-bottom:.5rem';
    msg.innerHTML = currentLanguage === 'en'
      ? '<i class="bx bx-error-circle"></i> Error sending. Email me at codingcrow653@gmail.com'
      : '<i class="bx bx-error-circle"></i> Error al enviar. Escríbeme a codingcrow653@gmail.com';
    btn.innerHTML = orig;
    btn.disabled = false;
  }
}

/* Apply the saved language after the DOM is ready. */
applyLanguage(currentLanguage);
