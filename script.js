/* ===========================
   PAGE LOADER
=========================== */

const loader = document.createElement("div");
loader.className = "page-loader";
loader.innerHTML = `<div class="loader-logo">A.O.L.S</div>`;
document.body.prepend(loader);

window.addEventListener("load", () => {
    setTimeout(() => {
        loader.classList.add("fade-out");
        setTimeout(() => loader.remove(), 700);
    }, 900);
});


/* ===========================
   MOBILE MENU
=========================== */

const menuBtn   = document.querySelector(".menu-btn");
const navbar    = document.querySelector("#navbar");
const menuIcon  = document.querySelector(".menu-btn i");
const header    = document.querySelector("header");

// إنشاء الـ overlay وإضافته للصفحة
const navOverlay = document.createElement("div");
navOverlay.className = "nav-overlay";
document.body.appendChild(navOverlay);

function closeMenu() {
    navbar?.classList.remove("active");
    navOverlay.classList.remove("active");
    document.body.classList.remove("nav-open");
    menuIcon?.classList.remove("fa-xmark");
    menuIcon?.classList.add("fa-bars");
}

function openMenu() {
    navbar?.classList.add("active");
    navOverlay.classList.add("active");
    document.body.classList.add("nav-open");
    menuIcon?.classList.remove("fa-bars");
    menuIcon?.classList.add("fa-xmark");
}

if (menuBtn && navbar && menuIcon) {

    menuBtn.addEventListener("click", () => {
        const isOpen = navbar.classList.contains("active");
        isOpen ? closeMenu() : openMenu();
    });

}

// قفل المنيو لما تدوس على أي رابط
document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

// قفل المنيو لما تدوس على الـ overlay نفسه
navOverlay.addEventListener("click", closeMenu);

/* ===========================
   SCROLL PROGRESS BAR
=========================== */

const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);


/* ===========================
   SCROLL TO TOP BUTTON
=========================== */

const scrollTopBtn = document.createElement("button");
scrollTopBtn.className = "scroll-top";
scrollTopBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


/* ===========================
   SCROLL EVENTS
=========================== */

window.addEventListener("scroll", () => {

    const scrollTop  = window.scrollY;
    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;

    progressBar.style.width =
        `${pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0}%`;

    header?.classList.toggle("scroll", scrollTop > 50);

    scrollTopBtn.classList.toggle("show", scrollTop > 500);

});


/* ===========================
   HERO ENTRANCE (STAGGERED)
=========================== */

const heroH1      = document.querySelector(".hero-content h1");
const heroPara    = document.querySelector(".hero-content p");
const heroButtons = document.querySelector(".hero-buttons");

[heroH1, heroPara, heroButtons].forEach((el, i) => {
    if (!el) return;
    el.style.opacity   = "0";
    el.style.transform = "translateY(35px)";
    setTimeout(() => {
        el.style.transition = "opacity .85s cubic-bezier(.22,1,.36,1), transform .85s cubic-bezier(.22,1,.36,1)";
        el.style.opacity    = "1";
        el.style.transform  = "translateY(0)";
    }, 1000 + i * 200);
});




/* ===========================
   REVEAL ON SCROLL (STAGGERED GRID)
=========================== */

const revealElements = document.querySelectorAll(
    ".hero-content, .title, .feature-card, .stage-card, .stat-box, .news-card, .gallery-box, .teacher-card"
);

revealElements.forEach(el => el.classList.add("reveal"));

// Stagger cards inside grid containers
document.querySelectorAll(
    ".feature-container, .stage-container, .news-container, .gallery-container, .stats"
).forEach(container => {
    container.querySelectorAll(".reveal").forEach((card, i) => {
        card.style.transitionDelay = `${i * 0.09}s`;
    });
});

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);

revealElements.forEach(el => revealObserver.observe(el));


/* ===========================
   COUNTER ANIMATION (EASED)
=========================== */

function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

const counters = document.querySelectorAll(".stat-box h2");

const counterObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const counter    = entry.target;
            const finalValue = parseInt(counter.textContent.replace(/\D/g, ""));
            const duration   = 2000;
            const startTime  = performance.now();

            function tick(now) {
                const progress = Math.min((now - startTime) / duration, 1);
                const eased    = easeOutExpo(progress);
                counter.textContent = `${Math.floor(eased * finalValue)}+`;
                if (progress < 1) requestAnimationFrame(tick);
                else counter.textContent = `${finalValue}+`;
            }

            requestAnimationFrame(tick);
            observer.unobserve(counter);
        });
    },
    { threshold: 0.5 }
);

counters.forEach(c => counterObserver.observe(c));


/* ===========================
   3D TILT EFFECT
=========================== */

if (window.matchMedia("(pointer: fine)").matches) {

    document.querySelectorAll(".feature-card, .stage-card, .stat-box, .news-card").forEach(card => {

        card.addEventListener("mousemove", e => {
            const rect  = card.getBoundingClientRect();
            const x     = e.clientX - rect.left;
            const y     = e.clientY - rect.top;
            const rotX  = ((y - rect.height / 2) / (rect.height / 2)) * -8;
            const rotY  = ((x - rect.width  / 2) / (rect.width  / 2)) *  8;
            card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transition = "transform .4s ease";
            card.style.transform  = "";
            setTimeout(() => (card.style.transition = ""), 400);
        });

    });

}


/* ===========================
   HERO PARALLAX (MOUSE)
=========================== */

const hero        = document.querySelector(".hero");
const heroContent = document.querySelector(".hero-content");

if (hero && heroContent && window.matchMedia("(pointer: fine)").matches) {

    hero.addEventListener("mousemove", e => {
        const x = (e.clientX / window.innerWidth  - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        heroContent.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
    });

    hero.addEventListener("mouseleave", () => {
        heroContent.style.transition = "transform .6s ease";
        heroContent.style.transform  = "";
        setTimeout(() => (heroContent.style.transition = ""), 600);
    });

}




/* ===========================
   GALLERY OVERLAY ON HOVER
=========================== */

document.querySelectorAll(".gallery-box").forEach(box => {

    box.addEventListener("mouseenter", () => {
        box.style.background = "rgba(37,99,235,.35)";
        box.style.letterSpacing = "3px";
    });

    box.addEventListener("mouseleave", () => {
        box.style.background    = "";
        box.style.letterSpacing = "";
    });

});


/* ===========================
   RIPPLE EFFECT ON BUTTONS
=========================== */

document.querySelectorAll(".btn, .stage-card a").forEach(btn => {

    btn.addEventListener("click", function(e) {

        const ripple = document.createElement("span");
        ripple.className = "ripple";

        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);

        ripple.style.cssText = `
            position:absolute;
            border-radius:50%;
            background:rgba(255,255,255,.4);
            width:${size}px;
            height:${size}px;
            left:${e.clientX - rect.left - size / 2}px;
            top:${e.clientY - rect.top  - size / 2}px;
            animation:rippleAnim .6s ease-out forwards;
            pointer-events:none;
        `;

        this.style.position = "relative";
        this.style.overflow = "hidden";
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 700);

    });

});
/* ===========================
   LANGUAGE SWITCHER
=========================== */

const translations = {

    en: {
        "nav-home": "HOME",
        "nav-principals":"PRINCIPALS",
        "nav-class":"CLASS",
        "nav-about": "ABOUT",
        "nav-contact": "CONTACT",

        "hero-title": `Welcome To <span>A.O.L. School</span>`,
        "hero-desc": "Building Future Leaders Through Quality Education, Innovation, and Excellence.",
        "hero-btn1": "Explore Classes",
        "hero-btn2": "Learn More",

        "features-title": "Why Choose A.O.L.S?",
        "features-desc": "We provide a modern educational environment that helps every student reach their full potential.",
        "feature1-title": "Modern Education",
        "feature1-desc": "Innovative learning methods designed for every student.",
        "feature2-title": "Professional Teachers",
        "feature2-desc": "Experienced teachers supporting academic excellence.",
        "feature3-title": "Smart Classrooms",
        "feature3-desc": "Technology integrated into every classroom.",
        "feature4-title": "Activities",
        "feature4-desc": "Sports, competitions and educational events.",

        "stages-title": "School Stages",
        "stage-kg-title": "KG",
        "stage-kg-desc": "Kindergarten Stage",
        "stage-primary-title": "Primary",
        "stage-primary-desc": "Primary School",
        "stage-prep-title": "Preparatory",
        "stage-prep-desc": "Preparatory School",
        "stage-sec-title": "Secondary",
        "stage-sec-desc": "Secondary School",
        "view-btn": "View",

        "news-title": "Latest News",
        "news1-title": "Summer Activities",
        "news1-desc": "Registration is now open for summer activities.",
        "news2-title": "School Competition",
        "news2-desc": "Join our annual academic competition.",
        "news3-title": "New School Year",
        "news3-desc": "Welcome back to a new year of learning.",

        "stats-students": "Students",
        "stats-teachers": "Teachers",
        "stats-classrooms": "Classrooms",
        "stats-experience": "Years Experience",

        "gallery-title": "School Gallery",
        "gallery1-title": "Activities",
        "gallery1-desc": "School Activities",
        "gallery2-title": "Classroom",
        "gallery2-desc": "Classroom Photos",
        "gallery3-title": "Competitions",
        "gallery3-desc": "School Competitions",
        "gallery4-title": "Students",
        "gallery4-desc": "Students Gallery",

        "footer-title": "A.O.L.S School",
        "footer-copyright": "© 2026 A.O.L.S School. All Rights Reserved",
        "footer-devby": "Developed By",

        "nav-devs": "DEVS",

        "class-choose-title": "Choose Your Class",
        "accordion-kg": "🎓 KG",
        "accordion-primary": "📚 Primary",
        "accordion-preparatory": "📝 Preparatory",
        "accordion-secondary": "🎯 Secondary",
        "class-kg1": "KG 1",
        "class-kg2": "KG 2",
        "class-primary1": "Primary 1",
        "class-primary2": "Primary 2",
        "class-primary3": "Primary 3",
        "class-primary4": "Primary 4",
        "class-primary5": "Primary 5",
        "class-primary6": "Primary 6",
        "class-prep1": "Preparatory 1",
        "class-prep2": "Preparatory 2",
        "class-prep3": "Preparatory 3",
        "class-sec1": "Secondary 1",
        "class-sec2": "Secondary 2",
        "class-sec3": "Secondary 3",

        "about-title": "About A.O.L.S School",
        "about-desc": "A.O.L.S School is a modern educational institution focused on providing high quality education, developing students' skills, and creating a safe environment for learning and creativity.",
        "about-vision-title": "Our Vision",
        "about-vision-desc": "Building a generation capable of innovation and leadership.",
        "about-mission-title": "Our Mission",
        "about-mission-desc": "Providing excellent education through modern methods and professional teachers.",
        "about-values-title": "Our Values",
        "about-values-desc": "Respect, creativity, teamwork and excellence.",

        "contact-title": "Contact Us",
        "contact-desc": "Have any questions? Feel free to contact AOLS School.",
        "contact-address-title": "Address",
        "contact-address-text": "School Location Here",
        "contact-phone-title": "School ID",
        "contact-email-title": "Email",

        "kg-title": "Kindergarten",
        "kg-desc": "Welcome to AOLS Kindergarten. A safe and creative environment where children start their learning journey.",
        "kg-sub1-title": "KG 1",
        "kg-sub1-desc": "Basic skills and activities",
        "kg-sub2-title": "KG 2",
        "kg-sub2-desc": "Preparing children for primary school",

        "primary-title": "Primary School",
        "primary-desc": "Developing students' skills and preparing them for secondary education.",
        "primary-sub1-title": "Primary 1",
        "primary-sub1-desc": "Science, Math, Languages and More",
        "primary-sub2-title": "Primary 2",
        "primary-sub2-desc": "Advanced curriculum and activities",
        "primary-sub3-title": "Primary 3",
        "primary-sub3-desc": "Advanced curriculum and activities",
        "primary-sub4-title": "Primary 4",
        "primary-sub4-desc": "Advanced curriculum and activities",
        "primary-sub5-title": "Primary 5",
        "primary-sub5-desc": "Advanced curriculum and activities",
        "primary-sub6-title": "Primary 6",
        "primary-sub6-desc": "Advanced curriculum and activities",

        "prep-title": "Preparatory School",
        "prep-desc": "Developing students' skills and preparing them for secondary education.",
        "prep-sub1-title": "Preparatory 1",
        "prep-sub1-desc": "Science, Math, Languages and More",
        "prep-sub2-title": "Preparatory 2",
        "prep-sub2-desc": "mawad tanya e3dady",
        "prep-sub3-title": "Preparatory 3",
        "prep-sub3-desc" : "mawad talta e3dady",

        "sec-title": "Secondary School",
        "sec-desc": "Preparing students for university through advanced education and skills development.",
        "sec-sub1-title": "Secondary 1",
        "sec-sub1-desc": "Academic foundation",
        "sec-sub2-title": "Secondary 2",
        "sec-sub2-desc": "Advanced subjects and preparation",
        "sec-sub3-text" : "Secondary 3",
        "sec-sub3-desc" : "mawad talta sanwy"
    },

    ar: {
        "nav-home": "الرئيسية",
        "nav-principals":"المديريين",
        "nav-class": "الفصول",
        "nav-about": "من نحن",
        "nav-contact": "تواصل معنا",

        "hero-title": `مرحباً بكم في <span>أحمد عرابي الرسميه لغات</span>`,
        "hero-desc": "نبني قادة المستقبل من خلال تعليم عالي الجودة، وابتكار، وتميز.",
        "hero-btn1": "استعرض الفصول",
        "hero-btn2": "اعرف أكتر",

        "features-title": "ليه تختار أحمد عرابي الرسمية لغات؟",
        "features-desc": "بنوفر بيئة تعليمية حديثة بتساعد كل طالب يوصل لأقصى إمكانياته.",
        "feature1-title": "تعليم حديث",
        "feature1-desc": "أساليب تعلم مبتكرة مصممة لكل طالب.",
        "feature2-title": "معلمين محترفين",
        "feature2-desc": "معلمين ذوي خبرة بيدعموا التميز الأكاديمي.",
        "feature3-title": "فصول ذكية",
        "feature3-desc": "تكنولوجيا مدمجة في كل فصل.",
        "feature4-title": "أنشطة",
        "feature4-desc": "رياضة، مسابقات، وفعاليات تعليمية.",

        "stages-title": "المراحل الدراسية",
        "stage-kg-title": "رياض الاطفال",
        "stage-kg-desc": "مرحلة رياض الاطفال",
        "stage-primary-title": "المرحلة الابتدائية",
        "stage-primary-desc": "المدرسة الابتدائية",
        "stage-prep-title": "المرحلة الإعدادية",
        "stage-prep-desc": "المدرسة الإعدادية",
        "stage-sec-title": "المرحلة الثانوية",
        "stage-sec-desc": "المدرسة الثانوية",
        "view-btn": "عرض",

        "news-title": "آخر الأخبار",
        "news1-title": "أنشطة صيفية",
        "news1-desc": "التسجيل متاح دلوقتي للأنشطة الصيفية.",
        "news2-title": "مسابقة مدرسية",
        "news2-desc": "شارك في مسابقتنا الأكاديمية السنوية.",
        "news3-title": "عام دراسي جديد",
        "news3-desc": "أهلاً بيكم في عام دراسي جديد.",

        "stats-students": "طالب",
        "stats-teachers": "معلم",
        "stats-classrooms": "فصل",
        "stats-experience": "سنة خبرة",

        "gallery-title": "معرض صور المدرسة",
        "gallery1-title": "الأنشطة المدرسية",
        "gallery1-desc": "أنشطة المدرسة",
        "gallery2-title": "الفصول الدراسية",
        "gallery2-desc": "صور الفصول",
        "gallery3-title": "المسابقات",
        "gallery3-desc": "مسابقات المدرسة",
        "gallery4-title": "الطلاب",
        "gallery4-desc": "معرض صور الطلاب",

        "footer-title": "مدرسة أحمد عرابي الرسميه لغات",
        "footer-copyright": " © 2026 جميع الحقوق محفوظه الي مدرسه احمد عرابي الرسميه لغات",
        "footer-devby": "تم التطوير بواسطة",

        "nav-devs": "المطورين",

        "class-choose-title": "اختر فصلك",
        "accordion-kg": "🎓 رياض الاطفال",
        "accordion-primary": "📚 الابتدائية",
        "accordion-preparatory": "📝 الإعدادية",
        "accordion-secondary": "🎯 الثانوية",
        "class-kg1": "رياض الاطفال 1",
        "class-kg2": "رياض الاطفال 2",
        "class-primary1": "ابتدائي 1",
        "class-primary2": "ابتدائي 2",
        "class-primary3": "ابتدائي 3",
        "class-primary4": "ابتدائي 4",
        "class-primary5": "ابتدائي 5",
        "class-primary6": "ابتدائي 6",
        "class-prep1": "إعدادي 1",
        "class-prep2": "إعدادي 2",
        "class-prep3": "إعدادي 3",
        "class-sec1": "ثانوي 1",
        "class-sec2": "ثانوي 2",
        "class-sec3": "ثانوي 3",

        "about-title": "عن مدرسة أحمد عرابي رسمه لغات",
        "about-desc": "مدرسة أحمد عرابي الرسميه لغات مؤسسة تعليمية حديثة بتركز على توفير تعليم عالي الجودة، وتنمية مهارات الطلاب، وخلق بيئة آمنة للتعلم والإبداع.",
        "about-vision-title": "رؤيتنا",
        "about-vision-desc": "بناء جيل قادر على الابتكار والقيادة.",
        "about-mission-title": "رسالتنا",
        "about-mission-desc": "تقديم تعليم متميز من خلال أساليب حديثة ومعلمين محترفين.",
        "about-values-title": "قيمنا",
        "about-values-desc": "الاحترام، الإبداع، العمل الجماعي، والتميز.",

        "contact-title": "تواصل معنا",
        "contact-desc": "عندك أي استفسار؟ تواصل مع مدرسة أحمد عرابي الرسميه لغات في أي وقت.",
        "contact-address-title": "العنوان",
        "contact-address-text": "موقع المدرسة هنا",
        "contact-phone-title": "الرقم التعريفي",
        "contact-email-title": "البريد الإلكتروني",

        "kg-title": "رياض الاطفال",
        "kg-desc": "أهلاً بيكم في حضانة أحمد عرابي الرسميه لغات. بيئة آمنة ومبدعة يبدأ فيها الأطفال رحلة التعلم.",
        "kg-sub1-title": "رياض الاطفال 1",
        "kg-sub1-desc": "مهارات وأنشطة أساسية",
        "kg-sub2-title": "رياض الاطفال 2",
        "kg-sub2-desc": "تجهيز الأطفال للمرحلة الابتدائية",

        "primary-title": "المرحلة الابتدائية",
        "primary-desc": "تنمية مهارات الطلاب وتجهيزهم للمرحلة الإعدادية.",
        "primary-sub1-title": "ابتدائي 1",
        "primary-sub1-desc": "علوم، رياضيات، لغات وأكتر",
        "primary-sub2-title": "ابتدائي 2 ",
        "primary-sub2-desc": "منهج متقدم وأنشطة",
        "primary-sub3-title": "ابتدائي 3",
        "primary-sub3-desc": "منهج متقدم وأنشطة",
        "primary-sub4-title": "ابتدائي 4",
        "primary-sub4-desc": "منهج متقدم وأنشطة",
        "primary-sub5-title": "ابتدائي 5",
        "primary-sub5-desc": "منهج متقدم وأنشطة",
        "primary-sub6-title": "ابتدائي 6",
        "primary-sub6-desc": "منهج متقدم وأنشطة",

        "prep-title": "المرحلة الإعدادية",
        "prep-desc": "تنمية مهارات الطلاب وتجهيزهم للمرحلة الثانوية.",
        "prep-sub1-title": "إعدادي 1",
        "prep-sub1-desc": "علوم، رياضيات، لغات وأكتر",
        "prep-sub2-title": "إعدادي 2 ",
        "prep-sub2-desc": "منهج متقدم وأنشطة",
        "prep-sub3-title": "إعدادي 3",
        "prep-sub3-desc" : "منهج متقدم وأنشطة",


        "sec-title": "المرحلة الثانوية",
        "sec-desc": "تجهيز الطلاب للجامعة من خلال تعليم متقدم وتنمية المهارات.",
        "sec-sub1-title": "ثانوي 1",
        "sec-sub1-desc": "الأساس الأكاديمي",
        "sec-sub2-title": "ثانوي 2 ",
        "sec-sub2-desc": "مواد متقدمة وتجهيز",
        "sec-sub3-title": "ثانوي 3",
        "sec-sub3-desc" : "منهج متقدم وأنشطة"
    }

};

const langSwitch = document.getElementById("langSwitch");
const htmlTag    = document.documentElement;

function applyLanguage(lang) {

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) el.textContent = translations[lang][key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(el => {
        const key = el.getAttribute("data-i18n-html");
        if (translations[lang][key]) el.innerHTML = translations[lang][key];
    });

    htmlTag.setAttribute("lang", lang);
    htmlTag.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    if (langSwitch) {
    const enSpan = langSwitch.querySelector(".ls-en");
    const arSpan = langSwitch.querySelector(".ls-ar");
    if (enSpan && arSpan) {
        enSpan.classList.toggle("ls-active", lang === "en");
        arSpan.classList.toggle("ls-active", lang === "ar");
    }
}

    localStorage.setItem("site-lang", lang);

}

const savedLang = localStorage.getItem("site-lang") || "en";
applyLanguage(savedLang);

langSwitch?.addEventListener("click", () => {
    const currentLang = htmlTag.getAttribute("lang") === "ar" ? "ar" : "en";
    const newLang = currentLang === "ar" ? "en" : "ar";
    applyLanguage(newLang);
});

/* ===========================
   ACTIVITIES TABS
=========================== */

// ================= Tabs =================

const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(btn => btn.classList.remove("active"));
        contents.forEach(content => content.classList.remove("active"));

        tab.classList.add("active");
        document.getElementById(tab.dataset.tab).classList.add("active");

    });

});

// ================= Image Popup =================

const modal      = document.getElementById("imageModal");
const popupImage = document.getElementById("popupImage");
const popupText  = document.getElementById("popupText");
const closeBtn   = document.querySelector(".close");

if (modal && popupImage && popupText && closeBtn) {

    // فتح الصورة عند الضغط عليها
    document.querySelectorAll(".championship-gallery img").forEach(img => {

        img.addEventListener("click", () => {

            popupImage.src = img.src;
            popupText.textContent = img.dataset.text || "";

            modal.classList.add("show");

        });

    });

    // غلق النافذة بزر ×
    closeBtn.addEventListener("click", () => {
        modal.classList.remove("show");
    });

    // غلق النافذة عند الضغط خارج المحتوى
    modal.addEventListener("click", (e) => {

        if (e.target === modal) {
            modal.classList.remove("show");
        }

    });

    // غلق النافذة بزر Escape
    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape") {
            modal.classList.remove("show");
        }

    });

}

