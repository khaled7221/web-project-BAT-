// script.js - Debug Version

const translations = {
    en: {
        logo_sub: "ENGINEERING",
        title: "Khaled | Computer Engineering Student",
        nav_home: "Home",
        nav_about: "About",
        nav_skills: "Skills",
        nav_services: "Services",
        nav_contact: "Contact",
      welcome_head: "Welcome",
        welcome_text: "Welcome to my personal portfolio website.",
        welcome_sub: "I am a Computer Engineering student with a passion for digital creation and linguistic precision.",
        welcome_note: "Use the menu above to browse my skills, services, and contact details.",about_title: "About Me",
        about_head: "Who Am I?",
        about_text: "I am a dedicated Computer Engineering student based in Turkey. I have a strong academic foundation in engineering logic and computer systems.",
        about_sub: "Beyond my studies, I am passionate about digital media. I combine my technical knowledge with creative skills to produce high-quality visual content.",
        edu_title: "My Education",
        edu_degree: "Bachelor of Computer Engineering",
        edu_status: "Undergraduate Student (Current)",
       skills_title: "My Skills",
        skills_head: "Technical & Creative Skills",
        skill_video: "Video Editing & Montage: Professional cutting, transitions, and effects.",
        skill_design: "Graphic Design: Advanced proficiency in Adobe Photoshop.",
        skill_office: "Office Tools: Expert in Microsoft Word, Excel, and PowerPoint.",
        skill_lang: "Linguistics: Professional Proofreading and Editing in English and Arabic.",
       services_title: "Services",
        service_head: "What I Offer",
        serv_1_t: "1. Video Production",
        serv_1_d: "Creating engaging video content, montages, and visual storytelling.",
        serv_2_t: "2. Content Editing",
        serv_2_d: "Reviewing documents for grammatical accuracy in English and Arabic.",
        serv_3_t: "3. Graphic Design",
        serv_3_d: "Photo manipulation and visual design using Adobe Photoshop.",
        contact_title: "Contact Me",
        contact_head: "Get In Touch",
        contact_text: "Feel free to contact me via phone or email.",
        contact_form_head: "Send a Message",
        lbl_name: "Name:",
        lbl_email: "Email:",
        lbl_msg: "Message:",
        btn_send: "Send Message"
    },
    tr: {
      title: "Khaled | Bilgisayar Mühendisliği Öğrencisi",
        nav_home: "Ana Sayfa",
        nav_about: "Hakkımda",
        nav_skills: "Yetenekler",
        nav_services: "Hizmetler",
        nav_contact: "İletişim",

        // Home Page
        welcome_head: "Hoş Geldiniz",
        welcome_text: "Kişisel portfolyo web siteme hoş geldiniz.",
        welcome_sub: "Dijital yaratıcılık ve dilsel hassasiyet tutkusu olan bir Bilgisayar Mühendisliği öğrencisiyim.",
        welcome_note: "Becerilerime ve hizmetlerime göz atmak için menüyü kullanın.",

        // About Page
        about_title: "Hakkımda",
        about_head: "Ben Kimim?",
        about_text: "Türkiye'de yaşayan özverili bir Bilgisayar Mühendisliği öğrencisiyim. Mühendislik mantığı ve bilgisayar sistemleri konusunda güçlü bir temele sahibim.",
        about_sub: "Derslerimin ötesinde dijital medyaya tutkum var. Teknik bilgimi yaratıcı becerilerimle birleştiriyorum.",
        edu_title: "Eğitimim",
        edu_degree: "Bilgisayar Mühendisliği Lisans",
        edu_status: "Lisans Öğrencisi (Devam Ediyor)",

        // Skills Page
        skills_title: "Yeteneklerim",
        skills_head: "Teknik ve Yaratıcı Beceriler",
        skill_video: "Video Kurgu & Montaj: Profesyonel kesim, geçişler ve efektler.",
        skill_design: "Grafik Tasarım: Adobe Photoshop konusunda ileri düzey uzmanlık.",
        skill_office: "Ofis Araçları: Microsoft Word, Excel ve PowerPoint uzmanı.",
        skill_lang: "Dilbilim: İngilizce ve Arapça dillerinde profesyonel redaksiyon.",

        // Services Page
        services_title: "Hizmetler",
        service_head: "Neler Sunuyorum?",
        serv_1_t: "1. Video Prodüksiyon",
        serv_1_d: "İlgi çekici video içerikleri ve montaj oluşturma.",
        serv_2_t: "2. İçerik Düzenleme",
        serv_2_d: "İngilizce ve Arapça belgelerin dilbilgisi açısından incelenmesi.",
        serv_3_t: "3. Grafik Tasarım",
        serv_3_d: "Adobe Photoshop kullanarak fotoğraf manipülasyonu.",

        // Contact Page
        contact_title: "İletişim",
        contact_head: "Bana Ulaşın",
        contact_text: "Telefon veya e-posta yoluyla benimle iletişime geçebilirsiniz.",
        contact_form_head: "Mesaj Gönder",
        lbl_name: "İsim:",
        lbl_email: "E-posta:",
        lbl_msg: "Mesaj:",
        btn_send: "Gönder"
    },
    ar: {
    title: "خالد | طالب هندسة حاسوب",
        nav_home: "الرئيسية",
        nav_about: "من أنا",
        nav_skills: "المهارات",
        nav_services: "الخدمات",
        nav_contact: "اتصل بي",

        // Home Page
        welcome_head: "أهلاً بك",
        welcome_text: "مرحباً بك في موقعي الشخصي.",
        welcome_sub: "أنا طالب هندسة حاسوب شغوف بالابتكار الرقمي والدقة اللغوية.",
        welcome_note: "استخدم القائمة في الأعلى لتصفح المهارات والخدمات.",

        // About Page
        about_title: "نبذة عني",
        about_head: "من أنا؟",
        about_text: "أنا طالب هندسة حاسوب مقيم في تركيا. لدي أساس أكاديمي قوي في المنطق الهندسي وأنظمة الحاسوب.",
        about_sub: "بجانب دراستي، أنا شغوف بالوسائط الرقمية وأجمع بين المعرفة التقنية والمهارات الإبداعية.",
        edu_title: "التعليم",
        edu_degree: "بكالوريوس هندسة الحاسوب",
        edu_status: "طالب جامعي (حالياً)",

        // Skills Page
        skills_title: "مهاراتي",
        skills_head: "المهارات التقنية والإبداعية",
        skill_video: "مونتاج الفيديو: قص احترافي، انتقالات، ومؤثرات بصرية.",
        skill_design: "التصميم الجرافيكي: إتقان متقدم لبرنامج أدوبي فوتوشوب.",
        skill_office: "برامج الأوفيس: خبير في Word و Excel و PowerPoint.",
        skill_lang: "اللغويات: تدقيق لغوي وتصحيح احترافي باللغتين الإنجليزية والعربية.",

        // Services Page
        services_title: "الخدمات",
        service_head: "ماذا أقدم؟",
        serv_1_t: "1. إنتاج الفيديو",
        serv_1_d: "إنشاء محتوى فيديو جذاب ومونتاج وقصص بصرية.",
        serv_2_t: "2. تحرير المحتوى",
        serv_2_d: "مراجعة المستندات وتدقيقها لغوياً باللغتين الإنجليزية والعربية.",
        serv_3_t: "3. التصميم الجرافيكي",
        serv_3_d: "تعديل الصور والتصميم البصري باستخدام فوتوشوب.",

        // Contact Page
        contact_title: "تواصل معي",
        contact_head: "ابق على تواصل",
        contact_text: "لا تتردد في الاتصال بي عبر الهاتف أو البريد الإلكتروني.",
        contact_form_head: "أرسل رسالة",
        lbl_name: "الاسم:",
        lbl_email: "البريد الإلكتروني:",
        lbl_msg: "الرسالة:",
        btn_send: "إرسال"
    }
};

function changeLanguage(lang) {
    console.log("Switching language to: " + lang); // Debug message

    const elements = document.querySelectorAll("[data-i18n]");
    
    elements.forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            element.innerText = translations[lang][key];
        } else {
            console.warn("Missing translation for key: " + key); // Debug warning
        }
    });

    // Change Direction
    if (lang === 'ar') {
        document.body.dir = "rtl";
    } else {
        document.body.dir = "ltr";
    }
    
    // Save preference
    localStorage.setItem('selectedLang', lang);
}

// Check if file is loaded
console.log("Script Loaded Successfully");

// Load saved language
window.onload = function() {
    const savedLang = localStorage.getItem('selectedLang') || 'en';
    changeLanguage(savedLang);
};