/**
 * 0. IMMEDIATE THEME CHECK (Prevent FOUC)
 */
(function () {
  const currentTheme = localStorage.getItem("bdrnk-theme");
  if (currentTheme === "dark") {
    document.documentElement.classList.add("dark-mode");
    document.body.classList.add("dark-mode");
  } else if (currentTheme === "space") {
    document.documentElement.classList.add("space-mode");
    document.body.classList.add("space-mode");
  }
})();

/**
 * 1. MULTI-LANGUAGE DICTIONARY (AZ, EN, RU)
 * Instant DOM update without reload.
 */
const i18n = {
  az: {
    header_subtitle: "Bakı Dövlət Rabitə və Nəqliyyat Kolleci",
    nav_home: "Ana Səhifə",
    nav_about: "Haqqımızda",
    nav_structure: "Struktur",
    nav_library: "Kitabxana",
    nav_lectures: "Videodərslər",
    nav_sis: "Tələbə Portalı",
    nav_contact: "Əlaqə",
    nav_register: "Qeydiyyat",
    hero_badge: "Rəsmi Təhsil Portalı",
    hero_title: "Bakı Dövlət Rabitə və<br>Nəqliyyat Kolleci",
    hero_desc:
      "Gələcəyin rabitə və nəqliyyat mütəxəssislərini yetişdirən müasir təhsil mərkəzi.",
    hero_cta_portal: "Tələbə Portalı",
    hero_cta_about: "Haqqımızda",
    stat_students: "Tələbə",
    stat_teachers: "Müəllim",
    stat_years: "İl Təcrübə",
    stat_programs: "İxtisas",
    about_badge: "Missiyamız",
    about_title: "Haqqımızda",
    about_p1:
      "Bakı Dövlət Rabitə və Nəqliyyat Kolleci Azərbaycanda orta ixtisas təhsili pilləsi üzrə fəaliyyət göstərən ən qocaman və zəngin ənənələrə malik təhsil müəssisələrindən biridir. Kollecin yaranma tarixi 1923-cü ilə təsadüf edir. Həmin tarixdən etibarən müəssisə müxtəlif adlar altında fəaliyyət göstərərək respublikanın rabitə və nəqliyyat sektorları üçün minlərlə ixtisaslı kadr hazırlamışdır.",
    about_p2:
      "Azərbaycan Respublikası Nazirlər Kabinetinin 16 iyun 2011-ci tarixli Qərarına əsasən Bakı Rabitə və Bakı Dəmir Yolu texnikumları birləşdirilərək onların bazasında Bakı Dövlət Rabitə və Nəqliyyat Kolleci yaradılmışdır. Hazırda kollecdə tədris prosesi müasir tələblərə uyğun olaraq qurulmuşdur.",
    feature1_title: "Müasir Tədris",
    feature1_desc: "Beynəlxalq standartlara uyğun tədris proqramları",
    feature2_title: "Rəqəmsal Laboratoriya",
    feature2_desc: "Son texnologiya ilə təchiz olunmuş laboratoriyalar",
    feature3_title: "Tədbirlər",
    feature3_desc: "Kollecdə baş tutan ən son tədbirlər və yeniliklər",
    structure_badge: "Təşkilat",
    structure_title: "İnstitusional Struktur",
    structure_desc:
      "Rəhbərlik heyəti, şöbə müdirləri və fənn komissiyası sədrləri — bir baxışda.",
    cat_leadership: "Rəhbərlik",
    cat_leadership_sub: "Direktor və müavinlər",
    cat_departments: "Şöbələr",
    cat_departments_sub: "Tədris və inzibati şöbələr",
    cat_commissions: "Fənn Komissiyaları",
    cat_commissions_sub: "FBK sədrləri",
    cat_majors: "İxtisaslar",
    cat_majors_sub: "Tədris olunan ixtisaslar",
    th_code: "Kod",
    th_major: "İxtisasın Adı",
    th_field: "Sahə",
    library_badge: "Resurslar",
    library_title: "Elektron Kitabxana",
    library_desc:
      "Dərs vəsaitləri və metodik materiallar — baxış və yükləmə imkanı ilə.",
    filter_all: "Hamısı",
    filter_comm: "Rabitə",
    filter_transport: "Nəqliyyat",
    filter_it: "İT",
    library_search_placeholder: "Kitab axtar...",
    lectures_badge: "Video",
    lectures_title: "Videodərslər",
    lectures_desc:
      "Müəllimlərimizin hazırladığı video dərslər və tədris materialları.",
    sis_badge: "Portal",
    sis_title: "Tələbə Məlumat Sistemi",
    sis_desc:
      "İmtahan nəticələri, davamiyyət və performans göstəricilərini izləyin.",
    sis_login_title: "Daxil olun",
    sis_login_hint: "Tələbə ID nömrənizi daxil edin",
    sis_login_btn: "Daxil ol",
    sis_error: "Tələbə tapılmadı. Zəhmət olmasa ID-ni düzgün daxil edin.",
    sis_demo_hint: "Demo: STU001, STU002, STU003",
    sis_logout: "Çıxış",
    dash_gpa: "GPA",
    dash_attendance: "Davamiyyət",
    dash_rank: "Sıralama",
    dash_exam_title: "İmtahan Nəticələri",
    exam_subject: "Fənn",
    exam_score: "Bal",
    exam_grade: "Qiymət",
    dash_attend_title: "Aylıq Davamiyyət",
    contact_badge: "Əlaqə",
    contact_title: "Bizimlə Əlaqə",
    cf_name: "Ad və Soyad",
    cf_email: "E-poçt",
    cf_message: "Mesaj",
    cf_send: "Göndər",
    cf_success: "Mesajınız göndərildi!",
    marquee1: "📢 2025/2026 tədris ili üçün qəbul elan olunub!",
    marquee2: "🏆 Tələbələrimiz respublika olimpiadasında 1-ci yeri qazandı!",
    marquee3: "📚 Yeni elektron kitabxana xidməti istifadəyə verildi.",
    marquee4: "🎓 Məzunlarımızın 92%-i ilk il ərzində iş tapır.",
    footer_desc:
      "Bakı Dövlət Rabitə və Nəqliyyat Kolleci — gələcəyin mütəxəssislərini yetişdiririk.",
    footer_quick: "Sürətli Keçidlər",
    footer_contact: "Əlaqə",
    dash_greeting: "Tədris Hesabatı",
    dash_group_prefix: "Qrup",
    sem1: "1-ci Semestr",
    sem2: "2-ci Semestr",
    th_n: "N",
    th_name: "Ad və Soyad",
    th_attendance: "Davamiyyət",
    th_exam: "İmtahan",
    th_final: "Yekun",
    th_grade: "Qiymət",
    grade_excellent: "Əla",
    grade_good: "Yaxşı",
    grade_satisfactory: "Kafi",
    grade_fail: "Qeyri-kafi",
    no_video: "Bu bölmədə hələlik video yoxdur.",
    no_book: "Təəssüf ki, nəticə tapılmadı.",
    btn_read: "Oxu",
    filter_informatika: "İnformatika",
    filter_tarix: "Tarix",
    filter_edebiyyat: "Ədəbiyyat",
    filter_huquq: "Hüquq",
    subj_tpt: "TPT",
    subj_os: "Əməliyyat sistemləri",
    subj_informatika: "İnformatika",
    subj_network: "Şəbəkə texnologiyaları",
    subj_architecture: "Kompüter arxitekturası",
    subj_database: "Verilənlər bazası",
    subj_math: "Riyaziyyat",
    subj_physics: "Fizika",
    fame_badge: "Uğurlarımız",
    fame_title: "Uğur Hekayələri",
    fame_desc: "Kollecimizin qürur mənbəyi olan tələbələrimiz və məzunlarımız.",
    calendar_badge: "Təqvim",
    calendar_title: "Akademik Təqvim",
    faq_badge: "Məlumat",
    faq_title: "Tez-tez verilən suallar",
    footer_copyright:
      "© 2026 BDRNK - Müəllif hüquqları qorunur. Hazırlayan: LJ",
  },
  en: {
    fame_badge: "Our Success",
    fame_title: "Wall of Fame",
    fame_desc: "The pride of our college — students and alumni who inspire us.",
    calendar_badge: "Calendar",
    calendar_title: "Academic Calendar",
    header_subtitle: "Baku State Communications and Transport College",
    nav_home: "Home",
    nav_about: "About Us",
    nav_structure: "Structure",
    nav_library: "Library",
    nav_lectures: "Lectures",
    nav_sis: "Student Portal",
    nav_contact: "Contact",
    nav_register: "Registration",
    hero_badge: "Official Educational Portal",
    hero_title: "Baku State Communications<br>and Transport College",
    hero_desc:
      "A modern educational center training future experts in communications and transport.",
    hero_cta_portal: "Student Portal",
    hero_cta_about: "About Us",
    stat_students: "Students",
    stat_teachers: "Teachers",
    stat_years: "Years Exp.",
    stat_programs: "Programs",
    about_badge: "Our Mission",
    about_title: "About Us",
    about_p1:
      "Baku State Communications and Transport College is one of the oldest and most tradition-rich educational institutions in Azerbaijan. Founded in 1923, the institution has operated under various names, preparing thousands of qualified professionals for the nation's communications and transport sectors.",
    about_p2:
      "In 2011, the Baku Communications and Baku Railway technical schools were merged to form the current college. Today, our educational process is built on modern requirements, focusing on IT, logistics, and high-tech engineering.",
    feature1_title: "Modern Education",
    feature1_desc: "Curricula aligned with international standards",
    feature2_title: "Digital Laboratories",
    feature2_desc: "Fully equipped with the latest tech",
    feature3_title: "Events",
    feature3_desc: "Latest events, seminars, and college news",
    structure_badge: "Organization",
    structure_title: "Institutional Structure",
    structure_desc:
      "Leadership, department heads, and commission chairs at a glance.",
    cat_leadership: "Leadership",
    cat_leadership_sub: "Director and deputies",
    cat_departments: "Departments",
    cat_departments_sub: "Academic and administrative",
    cat_commissions: "Subject Commissions",
    cat_commissions_sub: "Commission chairs",
    cat_majors: "Majors",
    cat_majors_sub: "Offered Specialties",
    th_code: "Code",
    th_major: "Specialty Name",
    th_field: "Field",
    library_badge: "Resources",
    library_title: "Digital Library",
    library_desc: "Textbooks and materials available for viewing and download.",
    filter_all: "All",
    filter_comm: "Communications",
    filter_transport: "Transport",
    filter_it: "IT",
    library_search_placeholder: "Search books...",
    lectures_badge: "Video",
    lectures_title: "Video Lectures",
    lectures_desc:
      "Video lessons and educational materials prepared by our teachers.",
    sis_badge: "Portal",
    sis_title: "Student Information System",
    sis_desc: "Track exam results, attendance, and performance metrics.",
    sis_login_title: "Sign In",
    sis_login_hint: "Enter your Student ID",
    sis_login_btn: "Login",
    sis_error: "Student not found. Please check your ID.",
    sis_demo_hint: "Demo: STU001, STU002, STU003",
    sis_logout: "Logout",
    dash_gpa: "GPA",
    dash_attendance: "Attendance",
    dash_rank: "Rank",
    dash_exam_title: "Exam Results",
    exam_subject: "Subject",
    exam_score: "Score",
    exam_grade: "Grade",
    dash_attend_title: "Monthly Attendance",
    contact_badge: "Contact",
    contact_title: "Contact Us",
    cf_name: "Full Name",
    cf_email: "Email",
    cf_message: "Message",
    cf_send: "Send",
    cf_success: "Message sent successfully!",
    marquee1: "📢 Admissions open for the 2025/2026 academic year!",
    marquee2: "🏆 Our students won 1st place in the national olympiad!",
    marquee3: "📚 The new digital library service is now live.",
    marquee4: "🎓 92% of our graduates find a job within the first year.",
    footer_desc:
      "Baku State Communications and Transport College — raising tomorrow's experts.",
    footer_quick: "Quick Links",
    footer_contact: "Contact",
    dash_greeting: "Academic Report",
    dash_group_prefix: "Group",
    sem1: "1st Semester",
    sem2: "2nd Semester",
    th_n: "N",
    th_name: "Full Name",
    th_attendance: "Attendance",
    th_exam: "Exam",
    th_final: "Final",
    th_grade: "Grade",
    grade_excellent: "Excellent",
    grade_good: "Good",
    grade_satisfactory: "Satisfactory",
    grade_fail: "Fail",
    no_video: "No videos available in this section yet.",
    no_book: "Sorry, no results found.",
    btn_read: "Read",
    filter_informatika: "Informatics",
    filter_tarix: "History",
    filter_edebiyyat: "Literature",
    filter_huquq: "Law",
    subj_tpt: "TPT",
    subj_os: "Operating Systems",
    subj_informatika: "Informatics",
    subj_network: "Network Technologies",
    subj_architecture: "Computer Architecture",
    subj_database: "Database",
    subj_math: "Mathematics",
    subj_physics: "Physics",
    faq_badge: "Information",
    faq_title: "Frequently Asked Questions",
    footer_copyright: "© 2026 BDRNK - All rights reserved. Created by: LJ",
  },
  ru: {
    header_subtitle: "Бакинский Государственный Колледж Связи и Транспорта",
    nav_home: "Главная",
    nav_about: "О нас",
    nav_structure: "Структура",
    nav_library: "Библиотека",
    nav_lectures: "Видеоуроки",
    nav_sis: "Студенческий Портал",
    nav_contact: "Контакты",
    nav_register: "Регистрация",
    hero_badge: "Официальный Портал",
    hero_title: "Бакинский Государственный<br>Колледж Связи и Транспорта",
    hero_desc:
      "Современный центр, готовящий специалистов будущего в области связи и транспорта.",
    hero_cta_portal: "Портал Студента",
    hero_cta_about: "О нас",
    stat_students: "Студентов",
    stat_teachers: "Учителей",
    stat_years: "Лет Опыта",
    stat_programs: "Специальностей",
    about_badge: "Наша Миссия",
    about_title: "О нас",
    about_p1:
      "Бакинский государственный колледж связи и транспорта является одним из старейших учебных заведений Азербайджана с богатыми традициями. Основанный в 1923 году, колледж подготовил тысячи квалифицированных кадров для секторов связи и транспорта республики.",
    about_p2:
      "В 2011 году на базе техникумов связи и железных дорог был создан единый колледж. Сегодня учебный процесс построен в соответствии с современными требованиями в области ИТ и транспорта.",
    feature1_title: "Современное Обучение",
    feature1_desc: "Программы по международным стандартам",
    feature2_title: "Цифровая Лаборатория",
    feature2_desc: "Оборудование по последнему слову техники",
    feature3_title: "Мероприятия",
    feature3_desc: "Последние события, семинары и новости колледжа",
    structure_badge: "Организация",
    structure_title: "Институциональная Структура",
    structure_desc: "Руководство, начальники отделов и председатели комиссий.",
    cat_leadership: "Руководство",
    cat_leadership_sub: "Директор и заместители",
    cat_departments: "Отделы",
    cat_departments_sub: "Академические и административные",
    cat_commissions: "Предметные Комиссии",
    cat_commissions_sub: "Председатели комиссий",
    cat_majors: "Специальности",
    cat_majors_sub: "Предлагаемые специальности",
    th_code: "Код",
    th_major: "Название специальности",
    th_field: "Сфера",
    library_badge: "Ресурсы",
    library_title: "Электронная Библиотека",
    library_desc:
      "Учебники и методические материалы для просмотра и скачивания.",
    filter_all: "Все",
    filter_comm: "Связь",
    filter_transport: "Транспорт",
    filter_it: "ИТ",
    library_search_placeholder: "Поиск книг...",
    lectures_badge: "Видео",
    lectures_title: "Видеоуроки",
    lectures_desc: "Видеоуроки и материалы, подготовленные нашими учителями.",
    sis_badge: "Портал",
    sis_title: "Студенческая Информ. Система",
    sis_desc: "Оценки, посещаемость и показатели успеваемости.",
    sis_login_title: "Войти",
    sis_login_hint: "Введите ваш студенческий ID",
    sis_login_btn: "Войти",
    sis_error: "Студент не найден. Проверьте ваш ID.",
    sis_demo_hint: "Демо: STU001, STU002, STU003",
    sis_logout: "Выйти",
    dash_gpa: "GPA",
    dash_attendance: "Посещаемость",
    dash_rank: "Рейтинг",
    dash_exam_title: "Результаты Экзаменов",
    exam_subject: "Предмет",
    exam_score: "Балл",
    exam_grade: "Оценка",
    dash_attend_title: "Посещаемость за Месяц",
    contact_badge: "Контакты",
    contact_title: "Свяжитесь с нами",
    cf_name: "Имя Фамилия",
    cf_email: "E-mail",
    cf_message: "Сообщение",
    cf_send: "Отправить",
    cf_success: "Сообщение отправлено!",
    marquee1: "📢 Открыт прием на 2025/2026 учебный год!",
    marquee2: "🏆 Наши студенты заняли 1-е место на олимпиаде!",
    marquee3: "📚 Запущена новая электронная библиотека.",
    marquee4: "🎓 92% выпускников находят работу в первый год.",
    footer_desc:
      "Бакинский Государственный Колледж Связи и Транспорта — растим специалистов будущего.",
    footer_quick: "Быстрые Ссылки",
    footer_contact: "Контакты",
    dash_greeting: "Учебный Отчёт",
    dash_group_prefix: "Группа",
    sem1: "1-й Семестр",
    sem2: "2-й Семестр",
    th_n: "N",
    th_name: "Имя и Фамилия",
    th_attendance: "Посещаемость",
    th_exam: "Экзамен",
    th_final: "Итого",
    th_grade: "Оценка",
    grade_excellent: "Отлично",
    grade_good: "Хорошо",
    grade_satisfactory: "Удовл.",
    grade_fail: "Неуд.",
    no_video: "В этом разделе пока нет видео.",
    no_book: "К сожалению, ничего не найдено.",
    btn_read: "Читать",
    filter_informatika: "Информатика",
    filter_tarix: "История",
    filter_edebiyyat: "Литература",
    filter_huquq: "Право",
    subj_tpt: "ТПТ",
    subj_os: "Операционные системы",
    subj_informatika: "Информатика",
    subj_network: "Сетевые технологии",
    subj_architecture: "Архитектура компьютера",
    subj_database: "Базы данных",
    subj_math: "Математика",
    subj_physics: "Физика",
    fame_badge: "Наши Успехи",
    fame_title: "История Успеха",
    fame_desc: "Студенты и выпускники, которыми гордится наш колледж.",
    calendar_badge: "Календарь",
    calendar_title: "Академический календарь",
    faq_badge: "Информация",
    faq_title: "Часто задаваемые вопросы",
    footer_copyright: "© 2026 BDRNK - Все права защищены. Разработчик: LJ",
  },
};

let currentLang = "az";

function gT(key) {
  return i18n[currentLang][key] || key;
}

function updateDOMTexts() {
  // Basic innerHTML translations
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (i18n[currentLang][key]) {
      el.innerHTML = i18n[currentLang][key];
    }
  });

  // Placeholder translations
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (i18n[currentLang][key]) {
      el.placeholder = i18n[currentLang][key];
    }
  });

  // Categories Sub-labels update explicitly (since they generated dynamically later sometimes)
  renderCategoriesCount();

  // Rerender active module texts
  if (
    document.getElementById("sis-dashboard").style.display === "block" &&
    currentGroup
  ) {
    renderGroupDashboard(currentGroup, activeSemester, activeSubject);
  }
}

/**
 * 2. CORE DATA MODULES (Mocking DB)
 * Institutional Structure
 */
const staffData = {
  leadership: [
    {
      id: "1",
      name_az: "Qurbanov Səbuhi",
      name_en: "Gurbanov Sabuhi",
      name_ru: "Гурбанов Сабухи",
      role_az: "Direktor",
      role_en: "Director",
      role_ru: "Директор",
      img: "sebuhi.png",
    },
    {
      id: "2",
      name_az: "Məmmədov Şahmurad",
      name_en: "Mammadov Shahmurad",
      name_ru: "Мамедов Шахмурад",
      role_az: "Tərbiyə işləri üzrə direktor müavini",
      role_en: "Vice-Director for Educational Affairs",
      role_ru: "Заместитель директора по воспитательной работе",
      img: "sahmurad.png",
    },
    {
      id: "3",
      name_az: "Səfiyev İsmayıl",
      name_en: "Safiyev Ismayil",
      name_ru: "Сафиев Исмаил",
      role_az: "İnzibati-təsərrüfat müavini",
      role_en: "Deputy Director for Administrative & Economic Affairs",
      role_ru: "Заместитель директора по административно-хозяйственной части",
      img: "ismayil3.png",
    },
    {
      id: "4",
      name_az: "Ağayev Munir",
      name_en: "Aghayev Munir",
      name_ru: "Агаев Мунир",
      role_az: "Tədris hissə müdiri",
      role_en: "Head of Academic Division",
      role_ru: "Начальник учебной части",
      img: "munir1.png",
    },
    {
      id: "5",
      name_az: "Rəhimov Azər",
      name_en: "Rahimov Azer",
      name_ru: "Рахимов Азер",
      role_az: "Baş mühasib",
      role_en: "Chief Accountant",
      role_ru: "Главный бухгалтер",
      img: "azer2.png",
    },
    {
      id: "6",
      name_az: "Tağıyeva Kəmalə",
      name_en: "Taghiyeva Kamala",
      name_ru: "Тагиева Кямаля",
      role_az: "Metodist",
      role_en: "Methodist",
      role_ru: "Методист",
      img: "kemale.png",
    },
  ],
  departments: [
    {
      id: "7",
      name_az: "Əhmədli Babək",
      name_en: "Ahmadli Babak",
      name_ru: "Ахмедли Бабек",
      role_az: "Telekommunikasiya şöbə müdiri",
      role_en: "Head of Telecommunications Dept",
      role_ru: "Заведующий отделом телекоммуникаций",
      img: "babek1.png",
    },
    {
      id: "8",
      name_az: "Məlikova Məlahət",
      name_en: "Malikova Malahat",
      name_ru: "Меликова Малахат",
      role_az: "Nəqliyyat şöbə müdiri",
      role_en: "Head of Transport Dept",
      role_ru: "Заведующая транспортным отделом",
      img: "melahet.png",
    },
    {
      id: "9",
      name_az: "Mayılova Səkinə",
      name_en: "Mayilova Sakina",
      name_ru: "Маилова Сакина",
      role_az: "Kompüter texnologiyaları şöbə müdiri",
      role_en: "Head of Computer Technologies Dept",
      role_ru: "Заведующая отделом компьютерных технологий",
      img: "sekine.png",
    },
    {
      id: "10",
      name_az: "Dadaşova Şöhlə",
      name_en: "Dadashova Shohla",
      name_ru: "Дадашова Шохла",
      role_az: "Poçt rabitəsi və mühasibat şöbə müdiri",
      role_en: "Head of Postal Comm. & Accounting Dept",
      role_ru: "Заведующая отделом почтовой связи и бухгалтерии",
      img: "sohle.png",
    },
    {
      id: "11",
      name_az: "Cəfərov Ceyhun",
      name_en: "Jafarov Jeyhun",
      name_ru: "Джафаров Джейхун",
      role_az: "Qiyabi şöbə müdiri",
      role_en: "Head of Correspondence Dept",
      role_ru: "Заведующий заочным отделом",
      img: "ceyhun2.png",
    },
    {
      id: "12",
      name_az: "Qurbanov Fizuli",
      name_en: "Gurbanov Fizuli",
      name_ru: "Гурбанов Физули",
      role_az: "Qeydiyyat, monitorinq və qiymətləndirmə şöbə müdiri",
      role_en: "Head of Registration & Monitoring Dept",
      role_ru: "Заведующий отделом регистрации и мониторинга",
      img: "fizuli1.png",
    },
    {
      id: "13",
      name_az: "Süleymanov Xəlil",
      name_en: "Suleymanov Khalil",
      name_ru: "Сулейманов Халил",
      role_az: "İstehsalat təcrübə şöbə müdiri",
      role_en: "Head of Internship Dept",
      role_ru: "Заведующий отделом производственной практики",
      img: "xelil2.png",
    },
    {
      id: "14",
      name_az: "Həsənova Rəsmiyyə",
      name_en: "Hasanova Rasmiyya",
      name_ru: "Гасанова Расмия",
      role_az: "İKT şöbə müdiri",
      role_en: "Head of ICT Dept",
      role_ru: "Заведующая отделом ИКТ",
      img: "resmiyye.png",
    },
  ],
  commissions: [
    {
      id: "15",
      name_az: "Ağaliyeva Ləman",
      name_en: "Agahaliyeva Laman",
      name_ru: "Агазаде Ляман",
      role_az: "Kadrlar üzrə mütəxəssis",
      role_en: "HR Specialist",
      role_ru: "Специалист по кадрам",
      img: "leman.png",
    },
    {
      id: "16",
      name_az: "Hacıyeva Vəfa",
      name_en: "Hajiyeva Vafa",
      name_ru: "Гаджиева Вафа",
      role_az: "Hüquqşünas",
      role_en: "Legal Counsel",
      role_ru: "Юрист",
      img: "vefa.png",
    },
    {
      id: "17",
      name_az: "Daşdəmirov Pənah",
      name_en: "Dashdamirov Panah",
      name_ru: "Дашдамиров Панах",
      role_az: "Mülki-müdafiə üzrə mühəndis",
      role_en: "Civil Defense Engineer",
      role_ru: "Инженер по гражданской обороне",
      img: "penah.png",
    },
    {
      id: "18",
      name_az: "Əliyeva Günay",
      name_en: "Aliyeva Gunay",
      name_ru: "Алиева Гюнай",
      role_az: "Laborant",
      role_en: "Laboratory Assistant",
      role_ru: "Лаборант",
      img: "gunay1.png",
    },
  ],
  majors: [
    {
      code: "040522",
      name_az: "Kompüter şəbəkələrinin və sistemlərinin istismarı",
      name_en: "Operation of Computer Networks and Systems",
      name_ru: "Эксплуатация компьютерных сетей и систем",
      field_az: "İKT və Proqramlaşdırma",
      field_en: "ICT & Programming",
      field_ru: "ИКТ и Программирование",
    },
    {
      code: "040523",
      name_az: "Telekommunikasiya şəbəkələri və kommutasiya sistemləri",
      name_en: "Telecommunication Networks and Switching Systems",
      name_ru: "Телекоммуникационные сети и системы коммутации",
      field_az: "Rabitə və Telekommunikasiya",
      field_en: "Comm. & Telecommunication",
      field_ru: "Связь и Телекоммуникации",
    },
    {
      code: "040524",
      name_az: "Rabitə qovşaqları və xidmət mərkəzləri",
      name_en: "Communication Nodes and Service Centers",
      name_ru: "Узлы связи и сервисные центры",
      field_az: "Rabitə və Poçt",
      field_en: "Comm. & Postal Services",
      field_ru: "Связь и Почта",
    },
    {
      code: "040525",
      name_az: "Poçt rabitəsi",
      name_en: "Postal Communication",
      name_ru: "Почтовая связь",
      field_az: "Logistika və Poçt",
      field_en: "Logistics & Postal",
      field_ru: "Логистика и Почта",
    },
    {
      code: "040527",
      name_az: "İnformasiya texnologiyaları sistemləri",
      name_en: "Information Technology Systems",
      name_ru: "Системы информационных технологий",
      field_az: "İKT və Sistem İdarəetməsi",
      field_en: "ICT & System Administration",
      field_ru: "ИКТ и Администрирование систем",
    },
    {
      code: "040535",
      name_az: "Avtomobil nəqliyyatı vasitələrinin texniki istismarı",
      name_en: "Technical Operation of Motor Vehicles",
      name_ru: "Техническая эксплуатация автомобильного транспорта",
      field_az: "Avtomobil Nəqliyyatı",
      field_en: "Motor Transport",
      field_ru: "Автомобильный транспорт",
    },
    {
      code: "040536",
      name_az: "Yol hərəkətinin təşkilı",
      name_en: "Organization of Road Traffic",
      name_ru: "Организация дорожного движения",
      field_az: "Nəqliyyatın Təhlükəsizliyi",
      field_en: "Transport Safety",
      field_ru: "Безопасность транспорта",
    },
    {
      code: "040537",
      name_az: "Dəmir yolu nəqliyyatında hərəkətin idarə edilməsi",
      name_en: "Traffic Management in Railway Transport",
      name_ru: "Управление движением на железнодорожном транспорте",
      field_az: "Dəmir Yolu",
      field_en: "Railway",
      field_ru: "Железная дорога",
    },
    {
      code: "040538",
      name_az: "Dəmir yolu nəqliyyatında avtomatika və telemexanika",
      name_en: "Automation and Telemechanics in Railway Transport",
      name_ru: "Автоматика и телемеханика на ж/д транспорте",
      field_az: "Dəmir Yolu Texnologiyası",
      field_en: "Railway Technology",
      field_ru: "Ж/д технологии",
    },
    {
      code: "040539",
      name_az: "Dəmir yolu nəqliyyatı təsərrüfatının istismarı və təmiri",
      name_en: "Operation and Repair of Railway Transport",
      name_ru: "Эксплуатация и ремонт железнодорожного хозяйства",
      field_az: "Dəmir Yolu Texnikası",
      field_en: "Railway Engineering",
      field_ru: "Ж/д техника",
    },
    {
      code: "040540",
      name_az: "Nəqliyyatda daşımaların və idarəetmənin təşkilı",
      name_en: "Organization of Transp. and Management",
      name_ru: "Организация перевозок и управление на транспорте",
      field_az: "Logistika və İdarəetmə",
      field_en: "Logistics & Management",
      field_ru: "Логистика и Управление",
    },
    {
      code: "040507",
      name_az: "Elektrik təchizatı (sahələr üzrə)",
      name_en: "Power Supply (by sectors)",
      name_ru: "Электроснабжение (по отраслям)",
      field_az: "Energetika",
      field_en: "Energy",
      field_ru: "Энергетика",
    },
    {
      code: "040401",
      name_az: "Mühasibat uçotu",
      name_en: "Accounting",
      name_ru: "Бухгалтерский учет",
      field_az: "İqtisadiyyat və Maliyyə",
      field_en: "Economics & Finance",
      field_ru: "Экономика и Финансы",
    },
    {
      code: "040402",
      name_az: "Maliyyə işi",
      name_en: "Finance",
      name_ru: "Финансы",
      field_az: "İqtisadiyyat və Maliyyə",
      field_en: "Economics & Finance",
      field_ru: "Экономика и Финансы",
    },
  ],
};

const libraryData = [
  {
    id: 3,
    title_az: "Microsoft Excel",
    title_en: "Microsoft Excel",
    title_ru: "Microsoft Excel",
    author_az: "Cədvəl və hesablamalar üzrə dərs vəsaiti.",
    author_en: "Textbook on spreadsheets and calculations.",
    author_ru: "Учебное пособие по таблицам и вычислениям.",
    category: "informatika",
    icon: "📗",
    url:
      "https://azontest.runasp.net/book/SpecialRead?id=38" +
      "&key=ABCD1234SECRET",
  },
  {
    id: 4,
    title_az: "Microsoft Word",
    title_en: "Microsoft Word",
    title_ru: "Microsoft Word",
    author_az: "Mətn redaktoru üzrə dərs vəsaiti.",
    author_en: "Textbook on the text editor.",
    author_ru: "Учебное пособие по текстовому редактору.",
    category: "informatika",
    icon: "📘",
    url:
      "https://azontest.runasp.net/book/SpecialRead?id=7" +
      "&key=ABCD1234SECRET",
  },
];

const lecturesData = [
  {
    id: 4,
    title_az: "Ədəbiyyat dərsi — Video dərs",
    title_en: "Literature Lesson — Video",
    title_ru: "Урок литературы — Видео",
    duration: "10:30",
    thumb: "https://img.youtube.com/vi/l0DMdzdPozI/hqdefault.jpg",
    category: "edebiyyat",
    url: "https://youtu.be/l0DMdzdPozI?si=HjWFGL-E3RriJTXx",
  },
  {
    id: 5,
    title_az: "Ədəbiyyat dərsi — 2-ci video",
    title_en: "Literature Lesson — Part 2",
    title_ru: "Урок литературы — Часть 2",
    duration: "12:00",
    thumb: "https://img.youtube.com/vi/tp0ACtSnR5g/hqdefault.jpg",
    category: "edebiyyat",
    url: "https://youtu.be/tp0ACtSnR5g?si=LC36Lg7fFTeBCbpU",
  },
  {
    id: 6,
    title_az: "İnformatika dərsi — 1",
    title_en: "Informatics Lesson — 1",
    title_ru: "Урок информатики — 1",
    duration: "15:00",
    thumb: "https://img.youtube.com/vi/drQpergnCEo/hqdefault.jpg",
    category: "informatika",
    url: "https://youtu.be/drQpergnCEo?si=ZAgRJrLMe6meCQRs",
  },
  {
    id: 7,
    title_az: "İnformatika dərsi — 2",
    title_en: "Informatics Lesson — 2",
    title_ru: "Урок информатики — 2",
    duration: "18:00",
    thumb: "https://img.youtube.com/vi/_cwUDtCh_vk/hqdefault.jpg",
    category: "informatika",
    url: "https://youtu.be/_cwUDtCh_vk?si=F_3-i4WRzk14fVv_",
  },
  {
    id: 8,
    title_az: "Tarix dərsi — 1",
    title_en: "History Lesson — 1",
    title_ru: "Урок истории — 1",
    duration: "20:00",
    thumb: "https://img.youtube.com/vi/GrOgYgtzTKQ/hqdefault.jpg",
    category: "tarix",
    url: "https://youtu.be/GrOgYgtzTKQ?si=4WPfJYPGYVLVLg_9",
  },
  {
    id: 9,
    title_az: "Tarix dərsi — 2",
    title_en: "History Lesson — 2",
    title_ru: "Урок истории — 2",
    duration: "22:00",
    thumb: "https://img.youtube.com/vi/UZrba576_T8/hqdefault.jpg",
    category: "tarix",
    url: "https://youtu.be/UZrba576_T8?si=jB3IiQ9BSK5sXcwT",
  },
  {
    id: 10,
    title_az: "Tarix dərsi — 3",
    title_en: "History Lesson — 3",
    title_ru: "Урок истории — 3",
    duration: "25:00",
    thumb: "https://img.youtube.com/vi/xc6hIRqRyHs/hqdefault.jpg",
    category: "tarix",
    url: "https://youtu.be/xc6hIRqRyHs?si=3DSY_C5XctpV7U_a",
  },
  {
    id: 11,
    title_az: "Hüquq dərsi — 1",
    title_en: "Law Lesson — 1",
    title_ru: "Урок права — 1",
    duration: "16:00",
    thumb: "https://img.youtube.com/vi/sq1g6Dj-yGk/hqdefault.jpg",
    category: "huquq",
    url: "https://youtu.be/sq1g6Dj-yGk?si=tpbGyNT3g7I7T6xP",
  },
  {
    id: 12,
    title_az: "Hüquq dərsi — 2",
    title_en: "Law Lesson — 2",
    title_ru: "Урок права — 2",
    duration: "19:00",
    thumb: "https://img.youtube.com/vi/T1mFmYSRAdM/hqdefault.jpg",
    category: "huquq",
    url: "https://youtu.be/T1mFmYSRAdM?si=sPCrU7S4sikahNW8",
  },
];

/** STUDENT INFORMATION SYSTEM MOCK DATA (Group Mode — Semester Logic) */
const groupDb = {
  "1313A": {
    groupName: "1313A - Kompüter texnologiyaları",
    students: [
      {
        name: "Əskərova Ləman",
        name_en: "Askarova Laman",
        name_ru: "Аскерова Ляман",
        attendance: 94,
        semester1: [
          { fenn: "TPT", imtahan: 90 },
          { fenn: "Əməliyyat sistemləri", imtahan: 85 },
          { fenn: "İnformatika", imtahan: 92 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 88 },
          { fenn: "Kompüter arxitekturası", imtahan: 84 },
          { fenn: "Verilənlər bazası", imtahan: 90 },
        ],
      },
      {
        name: "Eyvazlı Mübariz",
        name_en: "Eyvazli Mubariz",
        name_ru: "Эйвазлы Мубариз",
        attendance: 88,
        semester1: [
          { fenn: "TPT", imtahan: 95 },
          { fenn: "Əməliyyat sistemləri", imtahan: 88 },
          { fenn: "İnformatika", imtahan: 96 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 92 },
          { fenn: "Kompüter arxitekturası", imtahan: 86 },
          { fenn: "Verilənlər bazası", imtahan: 94 },
        ],
      },
      {
        name: "Fetullazadə İslam",
        name_en: "Fetullazade Islam",
        name_ru: "Фетуллазаде Ислам",
        attendance: 98,
        semester1: [
          { fenn: "TPT", imtahan: 100 },
          { fenn: "Əməliyyat sistemləri", imtahan: 98 },
          { fenn: "İnformatika", imtahan: 100 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 98 },
          { fenn: "Kompüter arxitekturası", imtahan: 96 },
          { fenn: "Verilənlər bazası", imtahan: 100 },
        ],
      },
      {
        name: "Mənsimova Xəyal",
        name_en: "Mansimova Khayal",
        name_ru: "Мансимова Хаял",
        attendance: 85,
        semester1: [
          { fenn: "TPT", imtahan: 72 },
          { fenn: "Əməliyyat sistemləri", imtahan: 68 },
          { fenn: "İnformatika", imtahan: 75 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 74 },
          { fenn: "Kompüter arxitekturası", imtahan: 70 },
          { fenn: "Verilənlər bazası", imtahan: 78 },
        ],
      },
      {
        name: "Əlizadə Nərgiz",
        name_en: "Alizade Nargiz",
        name_ru: "Ализаде Наргиз",
        attendance: 92,
        semester1: [
          { fenn: "TPT", imtahan: 90 },
          { fenn: "Əməliyyat sistemləri", imtahan: 86 },
          { fenn: "İnformatika", imtahan: 94 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 88 },
          { fenn: "Kompüter arxitekturası", imtahan: 85 },
          { fenn: "Verilənlər bazası", imtahan: 92 },
        ],
      },
      {
        name: "Həsənli Məhəmmədəli",
        name_en: "Hasanli Mahammadali",
        name_ru: "Гасанли Мухаммадали",
        attendance: 96,
        semester1: [
          { fenn: "TPT", imtahan: 96 },
          { fenn: "Əməliyyat sistemləri", imtahan: 94 },
          { fenn: "İnformatika", imtahan: 98 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 95 },
          { fenn: "Kompüter arxitekturası", imtahan: 92 },
          { fenn: "Verilənlər bazası", imtahan: 96 },
        ],
      },
      {
        name: "Hüseynli Ayxan",
        name_en: "Huseynli Aykhan",
        name_ru: "Гусейнли Айхан",
        attendance: 89,
        semester1: [
          { fenn: "TPT", imtahan: 82 },
          { fenn: "Əməliyyat sistemləri", imtahan: 78 },
          { fenn: "İnformatika", imtahan: 86 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 80 },
          { fenn: "Kompüter arxitekturası", imtahan: 76 },
          { fenn: "Verilənlər bazası", imtahan: 84 },
        ],
      },
      {
        name: "Abbaszadə Nəcmi",
        name_en: "Abbaszade Najmi",
        name_ru: "Аббасзаде Наджми",
        attendance: 97,
        semester1: [
          { fenn: "TPT", imtahan: 95 },
          { fenn: "Əməliyyat sistemləri", imtahan: 92 },
          { fenn: "İnformatika", imtahan: 98 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 94 },
          { fenn: "Kompüter arxitekturası", imtahan: 90 },
          { fenn: "Verilənlər bazası", imtahan: 96 },
        ],
      },
      {
        name: "Əliyev Ceyhun",
        name_en: "Aliyev Jayhun",
        name_ru: "Алиев Джейхун",
        attendance: 84,
        semester1: [
          { fenn: "TPT", imtahan: 68 },
          { fenn: "Əməliyyat sistemləri", imtahan: 65 },
          { fenn: "İnformatika", imtahan: 72 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 70 },
          { fenn: "Kompüter arxitekturası", imtahan: 66 },
          { fenn: "Verilənlər bazası", imtahan: 74 },
        ],
      },
      {
        name: "Məmmədov Fariz",
        name_en: "Mammadov Fariz",
        name_ru: "Мамедов Фариз",
        attendance: 95,
        semester1: [
          { fenn: "TPT", imtahan: 92 },
          { fenn: "Əməliyyat sistemləri", imtahan: 90 },
          { fenn: "İnformatika", imtahan: 95 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 90 },
          { fenn: "Kompüter arxitekturası", imtahan: 88 },
          { fenn: "Verilənlər bazası", imtahan: 94 },
        ],
      },
      {
        name: "Rəhmanov Adil",
        name_en: "Rahmanov Adil",
        name_ru: "Рахманов Адиль",
        attendance: 100,
        semester1: [
          { fenn: "TPT", imtahan: 100 },
          { fenn: "Əməliyyat sistemləri", imtahan: 100 },
          { fenn: "İnformatika", imtahan: 100 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 100 },
          { fenn: "Kompüter arxitekturası", imtahan: 100 },
          { fenn: "Verilənlər bazası", imtahan: 100 },
        ],
      },
      {
        name: "Mehdiyev Murad",
        name_en: "Mehdiyev Murad",
        name_ru: "Мехдиев Мурад",
        attendance: 93,
        semester1: [
          { fenn: "TPT", imtahan: 88 },
          { fenn: "Əməliyyat sistemləri", imtahan: 85 },
          { fenn: "İnformatika", imtahan: 90 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 86 },
          { fenn: "Kompüter arxitekturası", imtahan: 82 },
          { fenn: "Verilənlər bazası", imtahan: 88 },
        ],
      },
      {
        name: "Səlimov Tacir",
        name_en: "Salimov Tajir",
        name_ru: "Салимов Таджир",
        attendance: 87,
        semester1: [
          { fenn: "TPT", imtahan: 78 },
          { fenn: "Əməliyyat sistemləri", imtahan: 75 },
          { fenn: "İnformatika", imtahan: 82 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 76 },
          { fenn: "Kompüter arxitekturası", imtahan: 74 },
          { fenn: "Verilənlər bazası", imtahan: 80 },
        ],
      },
      {
        name: "Əkbərov Sübhan",
        name_en: "Akbarov Subhan",
        name_ru: "Акберов Субхан",
        attendance: 99,
        semester1: [
          { fenn: "TPT", imtahan: 100 },
          { fenn: "Əməliyyat sistemləri", imtahan: 98 },
          { fenn: "İnformatika", imtahan: 100 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 98 },
          { fenn: "Kompüter arxitekturası", imtahan: 96 },
          { fenn: "Verilənlər bazası", imtahan: 100 },
        ],
      },
      {
        name: "Salahlı Validə",
        name_en: "Salahli Valida",
        name_ru: "Салахлы Валида",
        attendance: 90,
        semester1: [
          { fenn: "TPT", imtahan: 84 },
          { fenn: "Əməliyyat sistemləri", imtahan: 80 },
          { fenn: "İnformatika", imtahan: 88 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 82 },
          { fenn: "Kompüter arxitekturası", imtahan: 80 },
          { fenn: "Verilənlər bazası", imtahan: 86 },
        ],
      },
    ],
  },
  "1313B": {
    groupName: "1313B - Kompüter texnologiyaları",
    students: [
      {
        name: "Abbasov Cavid",
        name_en: "Abbasov Javid",
        name_ru: "Аббасов Джавид",
        attendance: 95,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 94 },
          { fenn: "Fizika", imtahan: 90 },
          { fenn: "İnformatika", imtahan: 96 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 92 },
          { fenn: "Kompüter arxitekturası", imtahan: 88 },
          { fenn: "Verilənlər bazası", imtahan: 94 },
        ],
      },
      {
        name: "Mirzəyev Elnur",
        name_en: "Mirzayev Elnur",
        name_ru: "Мирзаев Эльнур",
        attendance: 88,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 80 },
          { fenn: "Fizika", imtahan: 76 },
          { fenn: "İnformatika", imtahan: 84 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 78 },
          { fenn: "Kompüter arxitekturası", imtahan: 74 },
          { fenn: "Verilənlər bazası", imtahan: 82 },
        ],
      },
      {
        name: "Kərimova Fatimə",
        name_en: "Karimova Fatima",
        name_ru: "Керимова Фатима",
        attendance: 97,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 98 },
          { fenn: "Fizika", imtahan: 96 },
          { fenn: "İnformatika", imtahan: 100 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 96 },
          { fenn: "Kompüter arxitekturası", imtahan: 94 },
          { fenn: "Verilənlər bazası", imtahan: 98 },
        ],
      },
      {
        name: "Sadiqov Rəsul",
        name_en: "Sadiqov Rasul",
        name_ru: "Садыгов Расул",
        attendance: 86,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 74 },
          { fenn: "Fizika", imtahan: 70 },
          { fenn: "İnformatika", imtahan: 78 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 72 },
          { fenn: "Kompüter arxitekturası", imtahan: 68 },
          { fenn: "Verilənlər bazası", imtahan: 76 },
        ],
      },
      {
        name: "Quliyeva Nərmin",
        name_en: "Guliyeva Narmin",
        name_ru: "Гулиева Нармин",
        attendance: 94,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 92 },
          { fenn: "Fizika", imtahan: 88 },
          { fenn: "İnformatika", imtahan: 94 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 90 },
          { fenn: "Kompüter arxitekturası", imtahan: 86 },
          { fenn: "Verilənlər bazası", imtahan: 92 },
        ],
      },
      {
        name: "Həsənov Fərid",
        name_en: "Hasanov Farid",
        name_ru: "Гасанов Фарид",
        attendance: 91,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 86 },
          { fenn: "Fizika", imtahan: 82 },
          { fenn: "İnformatika", imtahan: 90 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 84 },
          { fenn: "Kompüter arxitekturası", imtahan: 80 },
          { fenn: "Verilənlər bazası", imtahan: 88 },
        ],
      },
      {
        name: "Baxşıyev Tural",
        name_en: "Bakhshiyev Tural",
        name_ru: "Бахшиев Турал",
        attendance: 96,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 96 },
          { fenn: "Fizika", imtahan: 92 },
          { fenn: "İnformatika", imtahan: 98 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 94 },
          { fenn: "Kompüter arxitekturası", imtahan: 90 },
          { fenn: "Verilənlər bazası", imtahan: 96 },
        ],
      },
      {
        name: "Məhərrəmova Xəyalə",
        name_en: "Maharramova Khayala",
        name_ru: "Магеррамова Хаяла",
        attendance: 89,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 82 },
          { fenn: "Fizika", imtahan: 78 },
          { fenn: "İnformatika", imtahan: 86 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 80 },
          { fenn: "Kompüter arxitekturası", imtahan: 76 },
          { fenn: "Verilənlər bazası", imtahan: 84 },
        ],
      },
      {
        name: "Novruzov Murad",
        name_en: "Novruzov Murad",
        name_ru: "Новрузов Мурад",
        attendance: 93,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 90 },
          { fenn: "Fizika", imtahan: 86 },
          { fenn: "İnformatika", imtahan: 92 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 88 },
          { fenn: "Kompüter arxitekturası", imtahan: 84 },
          { fenn: "Verilənlər bazası", imtahan: 90 },
        ],
      },
      {
        name: "Süleymanova Fidan",
        name_en: "Suleymanova Fidan",
        name_ru: "Сулейманова Фидан",
        attendance: 98,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 100 },
          { fenn: "Fizika", imtahan: 96 },
          { fenn: "İnformatika", imtahan: 100 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 98 },
          { fenn: "Kompüter arxitekturası", imtahan: 94 },
          { fenn: "Verilənlər bazası", imtahan: 100 },
        ],
      },
      {
        name: "Xəlilov Vüqar",
        name_en: "Khalilov Vugar",
        name_ru: "Халилов Вугар",
        attendance: 85,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 72 },
          { fenn: "Fizika", imtahan: 68 },
          { fenn: "İnformatika", imtahan: 76 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 70 },
          { fenn: "Kompüter arxitekturası", imtahan: 66 },
          { fenn: "Verilənlər bazası", imtahan: 74 },
        ],
      },
      {
        name: "Paşayeva Zenfira",
        name_en: "Pashayeva Zenfira",
        name_ru: "Пашаева Зенфира",
        attendance: 92,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 88 },
          { fenn: "Fizika", imtahan: 84 },
          { fenn: "İnformatika", imtahan: 92 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 86 },
          { fenn: "Kompüter arxitekturası", imtahan: 82 },
          { fenn: "Verilənlər bazası", imtahan: 90 },
        ],
      },
      {
        name: "Şükürov İlkin",
        name_en: "Shukurov Ilkin",
        name_ru: "Шукюров Илькин",
        attendance: 90,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 84 },
          { fenn: "Fizika", imtahan: 80 },
          { fenn: "İnformatika", imtahan: 88 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 82 },
          { fenn: "Kompüter arxitekturası", imtahan: 78 },
          { fenn: "Verilənlər bazası", imtahan: 86 },
        ],
      },
      {
        name: "Ağayeva Arzu",
        name_en: "Aghayeva Arzu",
        name_ru: "Агаева Арзу",
        attendance: 95,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 94 },
          { fenn: "Fizika", imtahan: 90 },
          { fenn: "İnformatika", imtahan: 96 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 92 },
          { fenn: "Kompüter arxitekturası", imtahan: 88 },
          { fenn: "Verilənlər bazası", imtahan: 94 },
        ],
      },
      {
        name: "Cəbrayılov Samir",
        name_en: "Jabrayilov Samir",
        name_ru: "Джабраилов Самир",
        attendance: 87,
        semester1: [
          { fenn: "Riyaziyyat", imtahan: 78 },
          { fenn: "Fizika", imtahan: 74 },
          { fenn: "İnformatika", imtahan: 82 },
        ],
        semester2: [
          { fenn: "Şəbəkə texnologiyaları", imtahan: 76 },
          { fenn: "Kompüter arxitekturası", imtahan: 72 },
          { fenn: "Verilənlər bazası", imtahan: 80 },
        ],
      },
    ],
  },
};

let currentGroup = null;

/**
 * 3. CORE LOGIC / INITIALIZATION
 * Initialization unified at the end of the file
 */

// Calculate metrics
function getGrade(score) {
  if (score >= 91) return "A";
  if (score >= 81) return "B";
  if (score >= 71) return "C";
  if (score >= 61) return "D";
  if (score >= 51) return "E";
  return "F";
}
function scoreToPoint(score) {
  if (score >= 91) return 4.0;
  if (score >= 81) return 3.0;
  if (score >= 71) return 2.0;
  if (score >= 61) return 1.0;
  return 0.0;
}

/**
 * SCROLL & UI ENGINE (Antigravity Adaptability)
 */
function initScrollEngine() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("mobile-toggle");
  const overlay = document.getElementById("mobile-nav");
  const links = document.querySelectorAll(".mobile-nav-link");
  const html = document.documentElement;

  // Parallax Elements
  const heroBg = document.querySelector(".fluid-bg");
  const heroCanvas = document.getElementById("particles-canvas");
  const heroContent = document.querySelector(".hero-content");

  // Header Blur Effect & Parallax
  window.addEventListener(
    "scroll",
    () => {
      const scrolled = window.scrollY;

      // Header
      if (scrolled > 20) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }

      // Hero Parallax Effect (only apply if in viewport)
      if (scrolled < window.innerHeight) {
        if (heroBg) heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
        if (heroCanvas)
          heroCanvas.style.transform = `translateY(${scrolled * 0.2}px)`;
        if (heroContent) {
          heroContent.style.transform = `translateY(${scrolled * 0.15}px)`;
          heroContent.style.opacity = Math.max(
            0,
            1 - scrolled / (window.innerHeight * 0.8),
          );
        }
      }
    },
    { passive: true },
  );

  // Mobile Toggle
  toggle.addEventListener("click", () => {
    const isActive = toggle.classList.toggle("active");
    overlay.classList.toggle("active");
    html.classList.toggle("scroll-locked");
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      toggle.classList.remove("active");
      overlay.classList.remove("active");
      html.classList.remove("scroll-locked");
    });
  });

  // Reveal Animation
  const reveals = document.querySelectorAll(".reveal");
  const revealOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealOptions);

  reveals.forEach((r) => revealObserver.observe(r));

  Reveals.forEach((r) => revealObserver.observe(r));
}

/**
 * THEME ENGINE (Multi-Theme Support)
 */
function setTheme(theme) {
  document.body.classList.remove("light-mode", "dark-mode", "space-mode");

  if (theme === "dark") {
    document.body.classList.add("dark-mode");
  } else if (theme === "space") {
    document.body.classList.add("space-mode");
  }

  localStorage.setItem("bdrnk-theme", theme);
  document.documentElement.setAttribute("data-theme", theme);
}

function initThemeEngine() {
  const themeToggleBtn = document.getElementById("theme-toggle");
  const dropdownBtns = document.querySelectorAll(
    ".theme-dropdown button[data-theme-set]",
  );
  if (!themeToggleBtn) return;

  themeToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const wrap = themeToggleBtn.parentElement;
    wrap.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".theme-switcher-wrap")) {
      document
        .querySelector(".theme-switcher-wrap")
        ?.classList.remove("active");
    }
  });

  // Handle theme toggle via data-theme-set
  dropdownBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const targetTheme = btn.getAttribute("data-theme-set");
      const wrap = themeToggleBtn.parentElement;
      wrap.classList.remove("active"); // Close dropdown

      if (!document.startViewTransition) {
        setTheme(targetTheme);
        return;
      }

      // Get click coordinates for the ripple origin
      const x = e.clientX;
      const y = e.clientY;

      // Calculate distance to furthest corner to ensure ripple covers the screen
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const transition = document.startViewTransition(() => {
        setTheme(targetTheme);
      });

      transition.ready.then(() => {
        const isDark = targetTheme === "dark" || targetTheme === "space";

        // Animate the clip-path from standard circle to full screen
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: "ease-out",
            // Specify which pseudo-element to animate based on whether we are moving
            // to a dark theme or light theme. By default the 'new' state is on top.
            pseudoElement: "::view-transition-new(root)",
          },
        );
      });
    });
  });

  // Check saved theme initially
  const savedTheme =
    localStorage.getItem("bdrnk-theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light");
  setTheme(savedTheme);
}
const faqData = [
  {
    q: {
      az: "Qəbul prosesi necə aparılır?",
      ru: "Как проходит процесс поступления?",
      en: "How is the admission process conducted?",
    },
    a: {
      az: "Qəbul prosesi DİM tərəfindən keçirilən imtahan nəticələrinə əsasən aparılır. Müsabiqə şərtlərini ödəyən abituriyentlər ixtisas seçimi edə bilərlər.",
      ru: "Процесс поступления осуществляется на основе результатов экзаменов, проводимых ГЭЦ. Абитуриенты, набравшие проходной балл, могут участвовать в выборе специальностей.",
      en: "The admission process is conducted based on examination results held by SEC. Applicants who meet the competition requirements can participate in specialty selection.",
    },
  },
  {
    q: {
      az: "Dərs qrafiki necədir?",
      ru: "Каков график занятий?",
      en: "What is the class schedule?",
    },
    a: {
      az: "Dərslər iki növbəli rejimdə (səhər və günorta) keçirilir. Hər bir qrupun özünəməxsus cədvəli tədris bölməsi tərəfindən tərtib olunur.",
      ru: "Занятия проводятся в две смены (утренняя и дневная). Расписание для каждой группы составляется учебным отделом.",
      en: "Classes are held in two shifts (morning and afternoon). The schedule for each group is prepared by the academic department.",
    },
  },
  {
    q: {
      az: "Təcrübə proqramları varmı?",
      ru: "Есть ли программы стажировки?",
      en: "Are there internship programs?",
    },
    a: {
      az: "Bəli, tələbələrimiz müvafiq dövlət və özəl müəssisələrdə istehsalat təcrübəsi keçirlər. Bu, onlara real iş mühitini öyrənməyə kömək edir.",
      ru: "Да, наши студенты проходят производственную практику в соответствующих государственных и частных предприятиях. Это помогает им изучить реальную рабочую среду.",
      en: "Yes, our students undergo production internships in relevant state and private enterprises. This helps them learn the real work environment.",
    },
  },
  {
    q: {
      az: "Elektron kitabxanadan necə istifadə etmək olar?",
      ru: "Как пользоваться электронной библиотекой?",
      en: "How to use the electronic library?",
    },
    a: {
      az: "Saytımızın 'Kitabxana' bölməsinə daxil olaraq dərslikləri və resursları onlayn oxuya və ya yükləyə bilərsiniz.",
      ru: "Зайдя в раздел 'Библиотека' на нашем сайте, вы можете читать учебники и ресурсы онлайн или скачивать их.",
      en: "By accessing the 'Library' section of our website, you can read textbooks and resources online or download them.",
    },
  },
];

function initFAQModule() {
  const faqAccordion = document.getElementById("faq-accordion");
  if (!faqAccordion) return;

  function renderFAQ() {
    const openedIndices = [];
    faqAccordion.querySelectorAll(".faq-item.active").forEach((item, index) => {
      // We can map DOM position back if needed, but for simplicity let's just close all on language switch
      // or keep the structure simple:
    });

    faqAccordion.innerHTML = faqData
      .map(
        (item, index) => `
            <div class="faq-item reveal" style="transition-delay: ${index * 0.1}s">
                <button class="faq-question">
                    <span>${item.q[currentLang] || item.q.az}</span>
                    <div class="faq-icon"></div>
                </button>
                <div class="faq-answer">
                    <div class="faq-answer-content">
                        ${item.a[currentLang] || item.a.az}
                    </div>
                </div>
            </div>
        `,
      )
      .join("");

    // Re-init toggle listeners
    faqAccordion.querySelectorAll(".faq-question").forEach((btn, index) => {
      // Force reveal class to visible since they might be in viewport already after re-render
      setTimeout(() => btn.parentElement.classList.add("visible"), index * 100);

      btn.addEventListener("click", () => {
        const item = btn.parentElement;
        const isActive = item.classList.contains("active");

        // Close all others
        faqAccordion
          .querySelectorAll(".faq-item")
          .forEach((i) => i.classList.remove("active"));

        if (!isActive) {
          item.classList.add("active");
        }
      });
    });
  }

  renderFAQ();

  // Listen for language changes and completely re-render FAQ contents
  document.addEventListener("languageChanged", renderFAQ);
}

function animateValue(obj, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3); // Cubic ease out
    obj.innerHTML =
      Math.floor(easeOut * (end - start) + start) + (end > 1000 ? "+" : "");
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

/**
 * SIS LOGIN TILT — 3D Motion (Digital ID Experience)
 */
function initSISTilt() {
  const card = document.getElementById("sis-login");
  if (!card || window.matchMedia("(hover: none)").matches) return;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Subtle Perspective Tilt
    const rotateX = (centerY - y) / 25;
    const rotateY = (x - centerX) / 25;

    // Magnetic Attraction (Floating effect)
    const moveX = (x - centerX) / 15;
    const moveY = (y - centerY) / 15;

    // Update CSS variables for the Glow
    card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--my", `${(y / rect.height) * 100}%`);

    card.style.transform = `perspective(1500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${moveX}px, ${moveY}px, 0) scale(1.02)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = `perspective(1500px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0) scale(1)`;
  });
}

/**
 * LANGUAGE ENGINE (Language Orb)
 */
function initLanguageEngine() {
  const btns = document.querySelectorAll(".lang-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      // UI Toggle
      btns.forEach((b) => b.classList.remove("active"));
      const target = e.target;
      target.classList.add("active");

      // Set state & update DOM
      currentLang = target.getAttribute("data-lang");
      document.documentElement.lang = currentLang;
      updateDOMTexts();
      document.dispatchEvent(new CustomEvent("languageChanged"));
    });
  });
}

/**
 * PARTICLES ENGINE (CSS/Canvas Canvas - Institutional Blue)
 */
function initParticlesEngine() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width, height;
  let particles = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;

      // Theme-based particle colors
      const isSpace = document.body.classList.contains("space-mode");
      const isDark = document.body.classList.contains("dark-mode");
      const baseColor = isSpace
        ? "168, 85, 247"
        : isDark
          ? "52, 152, 219"
          : "27, 79, 114";
      const alpha = Math.random() * 0.4 + 0.1;
      this.color = `rgba(${baseColor}, ${alpha})`;
      this.baseColor = baseColor;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x > width || this.x < 0) this.speedX *= -1;
      if (this.y > height || this.y < 0) this.speedY *= -1;
    }
    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function init() {
    resize();
    particles = [];
    const count = window.innerWidth < 768 ? 20 : 50;
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      // Connect lines
      for (let j = i; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          ctx.beginPath();
          // Softer connecting lines using dynamic color
          ctx.strokeStyle = `rgba(${particles[i].baseColor}, ${0.1 - distance / 1500})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", init);
  init();
  animate();
}

/**
 * STRUCTURE MODULE (Direct Rendering UI & Air-Flow Modal)
 */
function renderCategoriesCount() {
  document.getElementById("count-leadership").textContent =
    staffData.leadership.length;
  document.getElementById("count-departments").textContent =
    staffData.departments.length;
  document.getElementById("count-commissions").textContent =
    staffData.commissions.length;
  document.getElementById("count-majors").textContent = staffData.majors.length;
}

function initStructureModule() {
  renderCategoriesCount();

  const triggers = document.querySelectorAll(".cat-trigger");
  const modal = document.getElementById("modal");
  const closeBtn = document.getElementById("modal-close");
  const grid = document.getElementById("grid");
  const modalTitle = document.getElementById("modal-title");
  const html = document.documentElement;

  function openModal(category) {
    const data = staffData[category];
    grid.innerHTML = "";

    let titleKey = "cat_" + category;
    modalTitle.textContent = gT(titleKey);

    if (category === "majors") {
      const tableWrap = document.createElement("div");
      tableWrap.className = "majors-table-wrap";
      tableWrap.innerHTML = `
                <table class="majors-table">
                    <thead>
                        <tr>
                            <th>${gT("th_code")}</th>
                            <th>${gT("th_major")}</th>
                            <th>${gT("th_field")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${data
                          .map(
                            (m, i) => `
                            <tr style="animation-delay: ${i * 0.03}s">
                                <td class="m-code" data-label="${i18n[currentLang].th_code}">${m.code || m.id}</td>
                                <td class="m-name" data-label="${i18n[currentLang].th_major}">${m[`name_${currentLang}`]}</td>
                                <td class="m-field" data-label="${i18n[currentLang].th_field}">
                                    <span class="field-badge">${m[`field_${currentLang}`]}</span>
                                </td>
                            </tr>
                        `,
                          )
                          .join("")}
                    </tbody>
                </table>
            `;
      grid.appendChild(tableWrap);
      grid.classList.add("table-mode");
    } else {
      grid.classList.remove("table-mode");
      data.forEach((person, index) => {
        const delay = index * 0.05;
        const name = person[`name_${currentLang}`];
        const role = person[`role_${currentLang}`];
        const card = document.createElement("div");
        card.className = "staff-card";
        card.style.animationDelay = `${delay}s`;
        card.innerHTML = `
                <div class="card-img-wrap">
                    <img src="${person.img}" alt="${name}" loading="lazy">
                </div>
                <div class="card-info">
                    <div class="card-accent-bar"></div>
                    <h4 class="card-name">${name}</h4>
                    <span class="card-role">${role}</span>
                </div>
            `;
        grid.appendChild(card);
      });
    }

    modal.classList.add("active");
    html.classList.add("scroll-locked");
  }

  function closeModal() {
    modal.classList.remove("active");
    html.classList.remove("scroll-locked");
    setTimeout(() => {
      grid.innerHTML = "";
    }, 500); // clear after transition
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-category");
      openModal(cat);
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

/**
 * DIGITAL LIBRARY (Search & Filter Logic)
 */
function initLibraryModule() {
  const grid = document.getElementById("books-grid");
  const searchInput = document.getElementById("library-search");
  const filterBtns = document.querySelectorAll(".filter-badge");

  function renderBooks(data) {
    grid.innerHTML = "";
    if (data.length === 0) {
      grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-dim);">${gT("no_book")}</p>`;
      return;
    }

    data.forEach((book) => {
      const title = book[`title_${currentLang}`];
      const card = document.createElement("div");
      card.className = "book-card reveal visible";

      const coverHtml = `
                <div class="book-card-inner">
                    <div class="book-cover">
                        <div class="book-emoji-wrap">
                            <span class="book-emoji">${book.icon}</span>
                        </div>
                        <div class="book-info">
                            <h4 class="book-title">${title}</h4>
                            <span class="book-author">${book[`author_${currentLang}`] || book.author_az}</span>
                            <div class="book-actions">
                                <button class="book-btn">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
                                    ${gT("btn_read")}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;

      if (book.url) {
        card.innerHTML = `<a href="${book.url}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit;display:block">${coverHtml}</a>`;
      } else {
        card.innerHTML = coverHtml;
      }
      grid.appendChild(card);
    });
  }

  function applyFilter() {
    const raw = searchInput.value || "";
    const query = raw
      .trim()
      .toLowerCase()
      .replace(/ı/g, "i")
      .replace(/ə/g, "e");

    const activeBtn = document.querySelector(
      "#library-filter .filter-badge.active",
    );
    const activeFilter = activeBtn
      ? activeBtn.getAttribute("data-filter")
      : "all";

    const filtered = libraryData.filter((book) => {
      const matchCategory =
        activeFilter === "all" || book.category === activeFilter;
      if (!query) return matchCategory;

      // Combine all text content and normalize for search
      const textToSearch = [
        book.title_az,
        book.title_en,
        book.title_ru,
        book.author_az,
        book.author_en,
        book.author_ru,
        book.category,
      ]
        .map((s) =>
          (s || "").toLowerCase().replace(/ı/g, "i").replace(/ə/g, "e"),
        )
        .join(" ");

      return matchCategory && textToSearch.includes(query);
    });

    renderBooks(filtered);
  }

  searchInput.addEventListener("input", applyFilter);

  const filterContainer = document.getElementById("library-filter");
  filterContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-badge");
    if (!btn) return;
    filterContainer
      .querySelectorAll(".filter-badge")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilter();
  });

  renderBooks(libraryData);

  // Re-render when language changes
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTimeout(applyFilter, 50);
    });
  });
}

/**
 * LECTURES HUB
 */
function initLecturesModule() {
  const grid = document.getElementById("lectures-grid");
  const filterContainer = document.getElementById("lecture-filter");

  function renderLectures(data) {
    grid.innerHTML = "";
    if (data.length === 0) {
      grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-dim);">${gT("no_video")}</p>`;
      return;
    }
    data.forEach((lec) => {
      const title = lec[`title_${currentLang}`];
      const card = document.createElement("div");
      card.className = "lecture-card reveal visible";
      if (lec.url) card.style.cursor = "pointer";

      card.innerHTML = `
                <div class="lecture-thumb">
                    <img src="${lec.thumb}" alt="Thumbnail" loading="lazy">
                    <div class="lecture-play">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                    </div>
                </div>
                <div class="lecture-info">
                    <h4 class="lecture-title">${title}</h4>
                    <div class="lecture-meta">
                        <span class="lecture-duration">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            ${lec.duration}
                        </span>
                        <span>BDRNK Media</span>
                    </div>
                </div>
            `;

      if (lec.url) {
        card.addEventListener("click", () => {
          window.open(lec.url, "_blank");
        });
      }

      grid.appendChild(card);
    });
  }

  function applyFilter() {
    const activeBtn = filterContainer.querySelector(".filter-badge.active");
    const filter = activeBtn ? activeBtn.getAttribute("data-filter") : "all";
    const filtered =
      filter === "all"
        ? lecturesData
        : lecturesData.filter((l) => l.category === filter);
    renderLectures(filtered);
  }

  // Filter clicks
  filterContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-badge");
    if (!btn) return;
    filterContainer
      .querySelectorAll(".filter-badge")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilter();
  });

  renderLectures(lecturesData);

  // Re-render when language changes
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTimeout(applyFilter, 50);
    });
  });
}

/**
 * GENIUS STUDENT PORTAL (SIS)
 */
function initSISEngine() {
  const form = document.getElementById("sis-form");
  const input = document.getElementById("sis-id");
  const error = document.getElementById("sis-error");
  const loginCard = document.getElementById("sis-login");
  const dashboard = document.getElementById("sis-dashboard");
  const logoutBtn = document.getElementById("sis-logout");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = input.value.trim().toUpperCase();

    // Check if map STU01 -> 1313A or STU002 -> 1313B exists
    let groupId = id;
    if (id === "STU01" || id === "STU001") groupId = "1313A";
    if (id === "STU02" || id === "STU002") groupId = "1313B";

    if (groupDb[groupId]) {
      error.textContent = "";
      currentGroup = groupDb[groupId];
      loginCard.style.display = "none";
      dashboard.style.display = "block";
      renderGroupDashboard(currentGroup);
    } else {
      error.textContent = "Qrup və ya Tələbə ID tapılmadı.";
    }
  });

  logoutBtn.addEventListener("click", () => {
    currentGroup = null;
    input.value = "";
    dashboard.style.display = "none";
    loginCard.style.display = "block";
  });
}

/**
 * GROUP DASHBOARD RENDERER (Semester + Subject Filter)
 */
let activeSemester = "semester1";
let activeSubject = null;

function renderGroupDashboard(group, semesterKey, subjectName) {
  semesterKey = semesterKey || activeSemester;
  activeSemester = semesterKey;

  // Subject name translation map (AZ fenn name -> i18n key)
  const subjKeyMap = {
    TPT: "subj_tpt",
    "Əməliyyat sistemləri": "subj_os",
    İnformatika: "subj_informatika",
    "Şəbəkə texnologiyaları": "subj_network",
    "Kompüter arxitekturası": "subj_architecture",
    "Verilənlər bazası": "subj_database",
    Riyaziyyat: "subj_math",
    Fizika: "subj_physics",
  };
  function translateSubj(name) {
    return subjKeyMap[name] ? gT(subjKeyMap[name]) : name;
  }

  // Set header
  document.getElementById("dash-group-name").textContent =
    gT("dash_group_prefix") + ": " + group.groupName;

  // Update semester tab active state and text
  document.querySelectorAll(".semester-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.semester === semesterKey);
    if (tab.dataset.semester === "semester1") tab.textContent = gT("sem1");
    if (tab.dataset.semester === "semester2") tab.textContent = gT("sem2");
  });

  // Extract unique subject names from the first student's semester data
  const subjects =
    group.students[0] && group.students[0][semesterKey]
      ? group.students[0][semesterKey].map((ex) => ex.fenn)
      : [];

  // Default to first subject or provided one
  if (!subjectName || !subjects.includes(subjectName)) {
    subjectName = subjects[0] || "";
  }
  activeSubject = subjectName;

  // Render subject filter buttons
  const filtersWrap = document.getElementById("subject-filters");
  filtersWrap.innerHTML = "";
  subjects.forEach((name) => {
    const btn = document.createElement("button");
    btn.className = "subject-btn" + (name === subjectName ? " active" : "");
    btn.textContent = translateSubj(name);
    btn.onclick = () => renderGroupDashboard(group, semesterKey, name);
    filtersWrap.appendChild(btn);
  });

  // Render table rows — one row per student, showing only selected subject
  const tbody = document.getElementById("group-table-body");
  tbody.innerHTML = "";

  group.students.forEach((student, index) => {
    const tr = document.createElement("tr");
    tr.className = "group-student-row";

    // Attendance badge
    let attClass = "high";
    if (student.attendance < 90) attClass = "medium";
    if (student.attendance < 85) attClass = "low";

    // Find the selected subject's exam data
    const semData = student[semesterKey] || [];
    const exam = semData.find((ex) => ex.fenn === subjectName);
    const imtahan = exam ? exam.imtahan : "—";
    const yekun = exam ? exam.imtahan : 0;
    const grade = exam ? getGradeFromTotal(yekun) : { letter: "—", cls: "" };

    // SVG Attendance Ring Calculations
    const radius = 18;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (student.attendance / 100) * circumference;

    tr.innerHTML = `
            <td>${index + 1}</td>
            <td class="student-name">${currentLang === "en" ? student.name_en : currentLang === "ru" ? student.name_ru : student.name}</td>
            <td>
                <div class="attendance-ring-container attendance-${attClass}">
                    <svg class="attendance-ring-svg" viewBox="0 0 44 44">
                        <circle class="attendance-ring-bg" cx="22" cy="22" r="${radius}"></circle>
                        <circle class="attendance-ring-progress" cx="22" cy="22" r="${radius}" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"></circle>
                    </svg>
                    <span class="attendance-ring-text">${student.attendance}%</span>
                </div>
            </td>
            <td><strong>${imtahan}</strong></td>
            <td><strong>${yekun}</strong></td>
            <td><span class="grade-badge ${grade.cls}">${grade.letter}</span></td>
        `;

    tbody.appendChild(tr);

    // Staggered Fade-In
    setTimeout(() => {
      tr.classList.add("stagger-in");
    }, index * 80);
  });

  // Bind semester tab clicks
  document.querySelectorAll(".semester-tab").forEach((tab) => {
    tab.onclick = () => {
      if (currentGroup) {
        renderGroupDashboard(currentGroup, tab.dataset.semester, null);
      }
    };
  });
}

function getGradeFromTotal(total) {
  if (total >= 90) return { letter: gT("grade_excellent"), cls: "grade-a" };
  if (total >= 70) return { letter: gT("grade_good"), cls: "grade-b" };
  if (total >= 50) return { letter: gT("grade_satisfactory"), cls: "grade-c" };
  return { letter: gT("grade_fail"), cls: "grade-d" };
}

/**
 * POST FORM (Contact Hub)
 */
function initForm() {
  const form = document.getElementById("contact-form");
  const msg = document.getElementById("form-success");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);

    fetch(form.action, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    })
      .then((res) => {
        msg.textContent = "Mesajınız uğurla göndərildi! ✓";
        msg.classList.add("show");
        form.reset();
        setTimeout(() => {
          msg.classList.remove("show");
        }, 5000);
      })
      .catch(() => {
        msg.textContent = "Xəta baş verdi. Yenidən cəhd edin.";
        msg.classList.add("show");
        setTimeout(() => {
          msg.classList.remove("show");
        }, 5000);
      });
  });
}

// Bootstrap App
document.addEventListener("DOMContentLoaded", () => {
  console.log("--- BDRNK App Bootstrap ---");

  function safeInit(name, fn) {
    try {
      console.log(`Initializing ${name}...`);
      fn();
      console.log(`${name} OK.`);
    } catch (e) {
      console.error(`ERROR in ${name}:`, e);
      // Non-blocking error reporting
    }
  }

  safeInit("Scroll", initScrollEngine);
  safeInit("Theme", initThemeEngine);
  safeInit("Language", initLanguageEngine);
  safeInit("Texts", updateDOMTexts);
  safeInit("SISTilt", initSISTilt);
  safeInit("Particles", initParticlesEngine);
  safeInit("Structure", initStructureModule);
  safeInit("Library", initLibraryModule);
  safeInit("Lectures", initLecturesModule);
  safeInit("SIS", initSISEngine);
  safeInit("Stats", initStatsCounter);

  // Default Group Dashboard Setup
  try {
    if (groupDb["1313A"]) {
      renderGroupDashboard(groupDb["1313A"], "semester1", null);
    }
  } catch (e) {
    console.error("ERROR in Dashboard Init:", e);
  }

  safeInit("Form", initForm);
  safeInit("FAQ", initFAQModule);
  safeInit("VideoCarousel", initVideoCarousel);
  safeInit("Preloader", initPreloader);
  safeInit("ContextMenu", initContextMenu);
  safeInit("SpotlightCards", initSpotlightCards);
  safeInit("3DMarquee", init3DMarquee);
});

function init3DMarquee() {
  const track = document.getElementById("marquee-track");
  if (!track) return;

  let rotationSpeed = 1; // Default animation speed multiplier
  let scrollTimeout;

  // Listen to scroll events to dynamically speed up the cylinder rotation
  window.addEventListener(
    "scroll",
    () => {
      // Boost the CSS animation playback rate when scrolling
      rotationSpeed = 4;
      track.style.animationDuration = `${20 / rotationSpeed}s`;

      // Clear the timeout if we are still scrolling
      clearTimeout(scrollTimeout);

      // After scrolling stops, return to normal speed smoothly
      scrollTimeout = setTimeout(() => {
        rotationSpeed = 1;
        track.style.animationDuration = `20s`;
      }, 150);
    },
    { passive: true },
  );
}

function initSpotlightCards() {
  const cards = document.querySelectorAll(".bento-cell");
  if (!cards.length) return;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });

    // Optional: Reset on mouse leave so it doesn't stay glowing at the edge
    card.addEventListener("mouseleave", () => {
      card.style.setProperty("--mouse-x", `50%`);
      card.style.setProperty("--mouse-y", `50%`);
    });
  });
}

function initContextMenu() {
  const cm = document.getElementById("custom-context-menu");
  if (!cm) return;

  // Open Custom Menu
  document.addEventListener("contextmenu", (e) => {
    // Prevent default browser menu
    e.preventDefault();

    let x = e.clientX;
    let y = e.clientY;

    // Keep inside viewport (Width ~ 220px, Height ~ 160px from CSS)
    if (x + 220 > window.innerWidth) x = window.innerWidth - 230;
    if (y + 160 > window.innerHeight) y = window.innerHeight - 170;

    cm.style.left = `${x}px`;
    cm.style.top = `${y}px`;
    cm.classList.add("active");
  });

  // Close Menu on Click Outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#custom-context-menu")) {
      cm.classList.remove("active");
    }
  });

  // Close Menu on scroll
  document.addEventListener(
    "scroll",
    () => {
      cm.classList.remove("active");
    },
    { passive: true },
  );

  // Actions
  const btnTheme = document.getElementById("cm-theme-toggle");
  const btnLogin = document.getElementById("cm-login");
  const btnTop = document.getElementById("cm-top");

  if (btnTheme) {
    btnTheme.addEventListener("click", (e) => {
      cm.classList.remove("active");

      // Check current theme and toggle it
      const current = localStorage.getItem("bdrnk-theme") || "light";
      const nextTheme =
        current === "dark" || current === "space" ? "light" : "dark";

      // Re-trigger the modern ripple effect using the header's buttons
      const targetRippleBtn = document.querySelector(
        `.theme-dropdown button[data-theme-set="${nextTheme}"]`,
      );
      if (targetRippleBtn) {
        // Fake the mouse event coordinates so the ripple starts center of screen
        const fakeEvent = new MouseEvent("click", {
          clientX: window.innerWidth / 2,
          clientY: window.innerHeight / 2,
          bubbles: true,
        });
        targetRippleBtn.dispatchEvent(fakeEvent);
      }
    });
  }

  if (btnLogin) {
    btnLogin.addEventListener("click", () => {
      cm.classList.remove("active");
      const sis = document.getElementById("sis");
      if (sis) {
        sis.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => document.getElementById("sis-id")?.focus(), 800);
      }
    });
  }

  if (btnTop) {
    btnTop.addEventListener("click", () => {
      cm.classList.remove("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  // Minimum display time for effect (e.g. 800ms) + window load time
  const minTime = 800;
  const startTime = Date.now();

  const hidePreloader = () => {
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, minTime - elapsed);

    setTimeout(() => {
      preloader.classList.add("fade-out");
      setTimeout(() => {
        preloader.style.display = "none";
      }, 800); // Wait for CSS transition to finish
    }, remaining);
  };

  if (document.readyState === "complete") {
    hidePreloader();
  } else {
    window.addEventListener("load", hidePreloader);
  }
}

function initVideoCarousel() {
  const section = document.getElementById("video-carousel");
  if (!section) return;

  const slides = section.querySelectorAll(".carousel-slide");
  const indicators = section.querySelectorAll(".indicator");
  const progressBars = section.querySelectorAll(".progress");
  let currentSlide = 0;
  const slideDuration = 6000; // 6 seconds per slide
  let timer = null;
  let progressAnimation = null;
  let startTime = null;

  if (slides.length === 0) return;

  // Helper: Pause all videos
  const pauseAllVideos = () => {
    slides.forEach((slide) => {
      const vid = slide.querySelector("video");
      if (vid) vid.pause();
    });
  };

  const goToSlide = (index) => {
    // Stop current animations & timers
    clearTimeout(timer);
    cancelAnimationFrame(progressAnimation);
    progressBars.forEach((p) => (p.style.width = "0%"));

    // Reset old slide
    slides[currentSlide].classList.remove("active");
    indicators[currentSlide].classList.remove("active");

    currentSlide = index;

    // Activate new slide
    slides[currentSlide].classList.add("active");
    indicators[currentSlide].classList.add("active");

    // Play the active video from start
    pauseAllVideos();
    const activeVid = slides[currentSlide].querySelector("video");
    if (activeVid) {
      activeVid.currentTime = 0;
      activeVid.play().catch((e) => console.log("Video autoplay blocked:", e));
    }

    // Start progress bar animation
    startTime = performance.now();
    const activeProgress = indicators[currentSlide].querySelector(".progress");

    const animateProgress = (timestamp) => {
      const elapsed = timestamp - startTime;
      const percentage = Math.min((elapsed / slideDuration) * 100, 100);
      activeProgress.style.width = `${percentage}%`;

      if (elapsed < slideDuration) {
        progressAnimation = requestAnimationFrame(animateProgress);
      }
    };
    progressAnimation = requestAnimationFrame(animateProgress);

    // Schedule next slide
    timer = setTimeout(() => {
      goToSlide((currentSlide + 1) % slides.length);
    }, slideDuration);
  };

  // Indicator Click Events
  indicators.forEach((ind, idx) => {
    ind.addEventListener("click", () => {
      goToSlide(idx);
    });
  });

  // Intersection Observer to Pause/Play when out of view
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // In view: restart slider
          goToSlide(currentSlide);
        } else {
          // Out of view: pause
          clearTimeout(timer);
          cancelAnimationFrame(progressAnimation);
          pauseAllVideos();
        }
      });
    },
    { threshold: 0.1 },
  );

  observer.observe(section);
}

function initStatsCounter() {
  const stats = document.querySelectorAll(".stat-number");
  const observerOptions = { threshold: 0.5 };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const countTo = parseInt(target.getAttribute("data-target"));
        const duration = 2000; // 2 seconds
        let startTime = null;

        const step = (timestamp) => {
          if (!startTime) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / duration, 1);
          target.innerText = Math.floor(progress * countTo);
          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            target.innerText = countTo;
          }
        };

        window.requestAnimationFrame(step);
        observer.unobserve(target);
      }
    });
  }, observerOptions);

  stats.forEach((stat) => observer.observe(stat));
}
