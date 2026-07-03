// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Scroll-reveal for sections
const revealTargets = document.querySelectorAll(
  '.about-grid, .timeline-item, .skill-card, .service-card, .project-card, .contact-links'
);

revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(18px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => observer.observe(el));

// Active nav link highlighting on scroll
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navAnchors.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--mint)' : '';
      });
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' });

sections.forEach(sec => navObserver.observe(sec));

// ============================================
// LANGUAGE SWITCHER
// ============================================
const translations = {
  en: {
    nav_home: "Home", nav_about: "About", nav_education: "Education",
    nav_skills: "Skills", nav_services: "Services", nav_portfolio: "Portfolio",
    nav_contact: "Contact", nav_hire: "Hire me",
    hero_avail: "Available for freelance",
    hero_greeting: "Hi, I'm <br><span class=\"highlight\">Aribi Kaouther<br>Sara</span>",
    hero_desc: "Engineering student at <strong>ENSGTS</strong>, specializing in Remote Sensing (Télédétection). Passionate about web development and modern digital solutions — combining engineering expertise and software craft to build impactful projects.",
    hero_view_projects: "View my projects", hero_contact_me: "Contact me",
    stat_focus_label: "Focus", stat_since_label: "Since", stat_based_label: "Based in", stat_based_value: "Algeria",
    scroll_label: "Scroll",
    chip_engineer: "Engineer", chip_remote_sensing: "Remote Sensing", chip_freelance: "Freelance", chip_web_dev: "Web Developer",
    about_eyebrow: "About", about_title: "A little about me",
    about_text: "I'm a student at <strong>ENSGTS</strong>, where I study Remote Sensing Engineering. Before that, I spent two years studying Computer Science at Université Mustapha Stambouli (2022–2024) — a foundation that still shapes how I approach problems today.<br><br>I'm passionate about both geospatial technologies and web development. My goal is to work as a Remote Sensing Engineer while building modern, commercial websites as a freelance web developer — bringing together two worlds I love.",
    about_stat1: "Years of study in tech", about_stat2: "Expected graduation", about_stat3: "Career paths, one vision",
    edu_eyebrow: "Education", edu_title: "Academic journey",
    edu_item1_field: "Computer Science",
    edu_item2_dates: "2024 — Expected 2027", badge_current: "Current",
    edu_item2_field: "Engineering in Remote Sensing (Télédétection)",
    skills_eyebrow: "Skills", skills_title: "What I work with",
    skill_a_title: "Programming", skill_b_title: "Web Development", skill_c_title: "Remote Sensing",
    tag_arcmap: "ArcMap", tag_envi: "ENVI", tag_sat_processing: "Satellite Image Processing",
    tag_img_class: "Image Classification", tag_env_monitoring: "Environmental Monitoring",
    services_eyebrow: "Services", services_title: "How I can help",
    service1_title: "Custom Website Development",
    service1_desc: "Designing and developing modern, responsive, and user-friendly websites tailored to client requirements.",
    service2_title: "Landing Page Design",
    service2_desc: "Creating attractive, high-converting landing pages for businesses, products, and personal brands.",
    service3_title: "Remote Sensing &amp; Spatial Data Analysis",
    service3_desc: "Analyzing satellite imagery and spatial data for environmental monitoring, hazard assessment, and geospatial decision-making.",
    service4_title: "Satellite Image Processing",
    service4_desc: "Processing and interpreting satellite imagery for flood prediction, wildfire detection, vegetation monitoring, and environmental analysis.",
    portfolio_eyebrow: "Portfolio", portfolio_title: "Selected projects",
    project1_tag: "Web Development", project1_title: "Commercial Website Development",
    project1_desc: "Personal projects focused on building responsive, modern commercial websites while continuously improving front-end development skills.",
    project2_tag: "Remote Sensing", project2_title: "Flood Prediction in Sidi Bel Abbès",
    project2_desc: "A remote sensing and spatial analysis project identifying flood-prone areas using satellite imagery and geospatial data.",
    project3_tag: "Satellite Imagery", project3_title: "Wildfire Detection",
    project3_desc: "Using satellite imagery to detect and monitor wildfire events through remote sensing techniques.",
    project4_tag: "Environmental", project4_title: "Forest Decline Detection",
    project4_desc: "A remote sensing project analyzing vegetation health and detecting forest degradation (dépérissement) using image processing techniques.",
    contact_eyebrow: "Contact", contact_title: "Let's work together",
    contact_lead: "Reach out for freelance web projects, collaboration, or a quick hello.",
    contact_label_email: "Email", contact_label_github: "GitHub", contact_label_linkedin: "LinkedIn",
    footer_rights: "© 2027 Aribi Kaouther Sara. All Rights Reserved.", footer_note: "Crafted with care."
  },
  fr: {
    nav_home: "Accueil", nav_about: "À propos", nav_education: "Formation",
    nav_skills: "Compétences", nav_services: "Services", nav_portfolio: "Portfolio",
    nav_contact: "Contact", nav_hire: "Engagez-moi",
    hero_avail: "Disponible en freelance",
    hero_greeting: "Bonjour, je suis <br><span class=\"highlight\">Aribi Kaouther<br>Sara</span>",
    hero_desc: "Étudiante ingénieure à <strong>l'ENSGTS</strong>, spécialisée en Télédétection. Passionnée par le développement web et les solutions numériques modernes — alliant expertise en ingénierie et savoir-faire logiciel pour créer des projets à fort impact.",
    hero_view_projects: "Voir mes projets", hero_contact_me: "Me contacter",
    stat_focus_label: "Spécialité", stat_since_label: "Depuis", stat_based_label: "Basée en", stat_based_value: "Algérie",
    scroll_label: "Défiler",
    chip_engineer: "Ingénieure", chip_remote_sensing: "Télédétection", chip_freelance: "Freelance", chip_web_dev: "Développeuse Web",
    about_eyebrow: "À propos", about_title: "Un peu à propos de moi",
    about_text: "Je suis étudiante à <strong>l'ENSGTS</strong>, où j'étudie l'ingénierie en télédétection. Auparavant, j'ai passé deux ans à étudier l'informatique à l'Université Mustapha Stambouli (2022–2024) — une base qui façonne encore ma façon d'aborder les problèmes aujourd'hui.<br><br>Je suis passionnée à la fois par les technologies géospatiales et le développement web. Mon objectif est de travailler comme ingénieure en télédétection tout en créant des sites web modernes et commerciaux en tant que développeuse web freelance — réunissant deux domaines que j'adore.",
    about_stat1: "Années d'études en technologie", about_stat2: "Diplôme prévu", about_stat3: "Deux parcours, une vision",
    edu_eyebrow: "Formation", edu_title: "Parcours académique",
    edu_item1_field: "Informatique",
    edu_item2_dates: "2024 — Prévu 2027", badge_current: "En cours",
    edu_item2_field: "Ingénierie en télédétection",
    skills_eyebrow: "Compétences", skills_title: "Mes outils de travail",
    skill_a_title: "Programmation", skill_b_title: "Développement Web", skill_c_title: "Télédétection",
    tag_arcmap: "ArcMap", tag_envi: "ENVI", tag_sat_processing: "Traitement d'images satellites",
    tag_img_class: "Classification d'images", tag_env_monitoring: "Surveillance environnementale",
    services_eyebrow: "Services", services_title: "Comment je peux aider",
    service1_title: "Développement de sites web sur mesure",
    service1_desc: "Conception et développement de sites web modernes, responsives et conviviaux, adaptés aux besoins des clients.",
    service2_title: "Conception de landing pages",
    service2_desc: "Création de pages d'atterrissage attrayantes et à fort taux de conversion pour entreprises, produits et marques personnelles.",
    service3_title: "Télédétection &amp; analyse de données spatiales",
    service3_desc: "Analyse d'images satellites et de données spatiales pour la surveillance environnementale, l'évaluation des risques et l'aide à la décision géospatiale.",
    service4_title: "Traitement d'images satellites",
    service4_desc: "Traitement et interprétation d'images satellites pour la prévision des inondations, la détection des feux de forêt, le suivi de la végétation et l'analyse environnementale.",
    portfolio_eyebrow: "Portfolio", portfolio_title: "Projets sélectionnés",
    project1_tag: "Développement Web", project1_title: "Développement de sites web commerciaux",
    project1_desc: "Projets personnels axés sur la création de sites web commerciaux modernes et responsives, tout en perfectionnant mes compétences en développement front-end.",
    project2_tag: "Télédétection", project2_title: "Prévision des inondations à Sidi Bel Abbès",
    project2_desc: "Un projet de télédétection et d'analyse spatiale identifiant les zones à risque d'inondation à partir d'images satellites et de données géospatiales.",
    project3_tag: "Imagerie satellite", project3_title: "Détection des feux de forêt",
    project3_desc: "Utilisation d'images satellites pour détecter et surveiller les feux de forêt grâce aux techniques de télédétection.",
    project4_tag: "Environnement", project4_title: "Détection du dépérissement forestier",
    project4_desc: "Un projet de télédétection analysant la santé de la végétation et détectant le dépérissement forestier à l'aide du traitement d'images.",
    contact_eyebrow: "Contact", contact_title: "Travaillons ensemble",
    contact_lead: "Contactez-moi pour des projets web freelance, une collaboration, ou simplement pour dire bonjour.",
    contact_label_email: "E-mail", contact_label_github: "GitHub", contact_label_linkedin: "LinkedIn",
    footer_rights: "© 2027 Aribi Kaouther Sara. Tous droits réservés.", footer_note: "Conçu avec soin."
  },
  ar: {
    nav_home: "الرئيسية", nav_about: "نبذة عني", nav_education: "التعليم",
    nav_skills: "المهارات", nav_services: "الخدمات", nav_portfolio: "الأعمال",
    nav_contact: "تواصل", nav_hire: "وظفني",
    hero_avail: "متاحة للعمل الحر",
    hero_greeting: "مرحبًا، أنا <br><span class=\"highlight\">أريبي كوثر<br>سارة</span>",
    hero_desc: "طالبة هندسة في <strong>ENSGTS</strong>، متخصصة في الاستشعار عن بعد (Télédétection). شغوفة بتطوير الويب والحلول الرقمية الحديثة — أجمع بين الخبرة الهندسية والمهارة البرمجية لبناء مشاريع ذات تأثير حقيقي.",
    hero_view_projects: "مشاهدة مشاريعي", hero_contact_me: "تواصل معي",
    stat_focus_label: "التخصص", stat_since_label: "منذ", stat_based_label: "مقرها في", stat_based_value: "الجزائر",
    scroll_label: "مرر للأسفل",
    chip_engineer: "مهندسة", chip_remote_sensing: "استشعار عن بعد", chip_freelance: "عمل حر", chip_web_dev: "مطورة ويب",
    about_eyebrow: "نبذة عني", about_title: "نبذة قصيرة عني",
    about_text: "أنا طالبة في <strong>ENSGTS</strong>، حيث أدرس هندسة الاستشعار عن بعد. قبل ذلك، أمضيت سنتين في دراسة علوم الحاسوب بجامعة مصطفى اسطمبولي (2022–2024) — وهي قاعدة ما زالت تشكل طريقة تعاملي مع المشكلات حتى اليوم.<br><br>أنا شغوفة بكل من التقنيات الجيومكانية وتطوير الويب. هدفي هو العمل كمهندسة استشعار عن بعد مع بناء مواقع ويب حديثة وتجارية كمطورة ويب مستقلة — جامعة بين عالمين أحبهما.",
    about_stat1: "سنوات دراسة في التقنية", about_stat2: "التخرج المتوقع", about_stat3: "مساران مهنيان، رؤية واحدة",
    edu_eyebrow: "التعليم", edu_title: "المسار الأكاديمي",
    edu_item1_field: "علوم الحاسوب",
    edu_item2_dates: "2024 — متوقع 2027", badge_current: "حاليًا",
    edu_item2_field: "هندسة الاستشعار عن بعد",
    skills_eyebrow: "المهارات", skills_title: "أدوات عملي",
    skill_a_title: "البرمجة", skill_b_title: "تطوير الويب", skill_c_title: "الاستشعار عن بعد",
    tag_arcmap: "ArcMap", tag_envi: "ENVI", tag_sat_processing: "معالجة الصور الفضائية",
    tag_img_class: "تصنيف الصور", tag_env_monitoring: "الرصد البيئي",
    services_eyebrow: "الخدمات", services_title: "كيف يمكنني المساعدة",
    service1_title: "تطوير مواقع ويب مخصصة",
    service1_desc: "تصميم وتطوير مواقع ويب حديثة ومتجاوبة وسهلة الاستخدام حسب متطلبات العميل.",
    service2_title: "تصميم صفحات الهبوط",
    service2_desc: "إنشاء صفحات هبوط جذابة وعالية التحويل للشركات والمنتجات والعلامات الشخصية.",
    service3_title: "الاستشعار عن بعد وتحليل البيانات المكانية",
    service3_desc: "تحليل الصور الفضائية والبيانات المكانية للرصد البيئي وتقييم المخاطر واتخاذ القرارات الجغرافية المكانية.",
    service4_title: "معالجة الصور الفضائية",
    service4_desc: "معالجة وتفسير الصور الفضائية للتنبؤ بالفيضانات، واكتشاف حرائق الغابات، ورصد الغطاء النباتي، والتحليل البيئي.",
    portfolio_eyebrow: "الأعمال", portfolio_title: "مشاريع مختارة",
    project1_tag: "تطوير الويب", project1_title: "تطوير مواقع ويب تجارية",
    project1_desc: "مشاريع شخصية تركز على بناء مواقع ويب تجارية حديثة ومتجاوبة، مع تطوير مستمر لمهارات الواجهة الأمامية.",
    project2_tag: "استشعار عن بعد", project2_title: "التنبؤ بالفيضانات في سيدي بلعباس",
    project2_desc: "مشروع استشعار عن بعد وتحليل مكاني لتحديد المناطق المعرضة للفيضانات باستخدام الصور الفضائية والبيانات الجغرافية المكانية.",
    project3_tag: "صور فضائية", project3_title: "اكتشاف حرائق الغابات",
    project3_desc: "استخدام الصور الفضائية لاكتشاف ورصد حرائق الغابات باستخدام تقنيات الاستشعار عن بعد.",
    project4_tag: "بيئة", project4_title: "اكتشاف تدهور الغابات",
    project4_desc: "مشروع استشعار عن بعد يحلل صحة الغطاء النباتي ويكتشف تدهور الغابات باستخدام معالجة الصور.",
    contact_eyebrow: "تواصل", contact_title: "لنعمل معًا",
    contact_lead: "تواصل معي للمشاريع الحرة أو التعاون أو مجرد إلقاء التحية.",
    contact_label_email: "البريد الإلكتروني", contact_label_github: "GitHub", contact_label_linkedin: "LinkedIn",
    footer_rights: "© 2027 أريبي كوثر سارة. جميع الحقوق محفوظة.", footer_note: "صُنع بعناية."
  }
};

const langButtons = document.querySelectorAll('.lang-btn');
const i18nTextEls = document.querySelectorAll('[data-i18n]');
const i18nHtmlEls = document.querySelectorAll('[data-i18n-html]');

function setLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  i18nTextEls.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  i18nHtmlEls.forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  langButtons.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
}

langButtons.forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
});

// ============================================
// THEME TOGGLE (wine red <-> beige)
// ============================================
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', () => {
  const isBeige = document.documentElement.getAttribute('data-theme') === 'beige';
  document.documentElement.setAttribute('data-theme', isBeige ? 'wine' : 'beige');
});