// Internationalization (i18n) Logic
const translations = {
    en: {
        nav_home: "Home",
        nav_explore: "Explore",
        nav_report: "Report",
        nav_admin: "Admin",
        footer_desc: "Community-driven network for reporting missing persons and lost items in Pakistan.",
        footer_desc_short: "Community Search Network",
        footer_about: "About",
        footer_contact: "Contact",
        footer_share: "Social Share Buttons",
        emergency_contacts: "Emergency Contacts",
        quick_links: "Quick Links",
        all_rights_reserved: "All rights reserved.",
        hero_title: "Connect. Locate. Reunite.",
        hero_title_1: "Connect.",
        hero_title_2: "Locate.",
        hero_title_3: "Reunite.",
        hero_subtitle: "Pakistan's most trusted community network for recovering lost items and reuniting missing persons.",
        hero_search_placeholder: "Search missing persons, items, or locations...",
        hero_badge: "Serving Pakistan's Communities",
        search: "Search",
        btn_report_missing: "Report Missing Person",
        btn_report_lost: "Report Lost Item",
        btn_view_nearby: "View Reports Near Me",
        latest_reports: "Latest Reports",
        status_missing: "Missing",
        status_found: "Found",
        status_closed: "Closed",
        status_pending: "Pending Verification",
        type_person: "Person",
        type_item: "Item",
        dummy_search: "Search by City, Province, Name...",
        form_title_missing: "Report a Missing Person",
        form_title_lost: "Report a Lost Item",
        admin_dashboard: "Admin Dashboard",
        // Home
        home_missing_list: "Missing Persons",
        home_items_list: "Lost & Found Items",
        home_no_records: "No records",
        call_edhi: "Edhi 115",
        call_chhipa: "Chhipa 1020",
        call_police: "Police 15",
        age_label: "Age: ",
        // Explore
        filter_all_types: "All Types",
        filter_missing_persons: "Missing Persons",
        filter_lost_items: "Lost Items",
        filter_all_pakistan: "All Pakistan",
        filter_btn_apply: "Apply",
        map_popup_contact: "Contact",
        // Report Form
        report_name: "Name:",
        report_age: "Age:",
        report_gender: "Gender:",
        report_city: "City:",
        report_province: "Province:",
        report_item_name: "Item Name:",
        report_category: "Category:",
        report_last_seen: "Last Seen Location:",
        report_description: "Description:",
        report_emergency_contact: "Emergency Contact:",
        report_alt_contact: "Alternate Contact:",
        report_btn_submit: "Submit Report",
        option_male: "Male",
        option_female: "Female",
        option_other: "Other",
        placeholder_name: "Ali Khan",
        placeholder_age: "12",
        placeholder_city: "Enter city manually",
        placeholder_item: "Black Wallet",
        placeholder_specify: "Please specify...",
        placeholder_last_seen: "e.g. Gulberg, Lahore",
        placeholder_desc: "Wearing blue shirt and jeans. Last seen on April 10th.",
        placeholder_phone: "0300-1234567",
        placeholder_alt_phone: "042-3456789",
        upload_btn: "Upload Photo",
        // Categories
        cat_valuables: "Valuables / Wallets",
        cat_electronics: "Electronics / Phones / Laptops",
        cat_documents: "Documents / ID Cards",
        cat_jewelry: "Jewelry / Watches",
        cat_bags: "Bags / Luggage",
        cat_keys: "Keys",
        cat_pets: "Pets",
        cat_vehicles: "Vehicles / Bicycles",
        cat_other: "Other",
        // Provinces
        prov_punjab: "Punjab",
        prov_sindh: "Sindh",
        prov_kp: "Khyber Pakhtunkhwa",
        prov_khyber_pakhtunkhwa: "Khyber Pakhtunkhwa",
        prov_balochistan: "Balochistan",
        prov_azad: "Azad Kashmir",
        prov_azad_kashmir: "Azad Kashmir",
        prov_gb: "Gilgit Baltistan",
        prov_islamabad: "Islamabad",
        // Admin
        admin_subtitle: "Moderation Panel for Rabta Reports",
        super_admin: "Super Admin",
        export_data: "Export Data",
        total_reports: "Total Reports",
        active_missing: "Active Missing",
        found_resolved: "Found / Resolved",
        reports_by_province: "Reports by Province",
        quick_actions: "Quick Actions",
        verify_users: "Verify Pending Users",
        broadcast_alert: "Broadcast Alert to NGOs",
        run_detection: "Run Duplicate Image Detection",
        report_verification: "Report Verification & Moderation",
        th_id_date: "ID / Date",
        th_subject: "Subject",
        th_location: "Location",
        th_status: "Status",
        th_actions: "Actions",
        search_id_name: "Search ID or Name...",
        // About
        about_title: "About Rabta",
        about_vision_title: "Our Vision",
        about_vision_desc: "To create a safer and more connected Pakistan where community efforts reunite missing persons with their families and lost items with their owners.",
        about_purpose_title: "Our Purpose",
        about_purpose_desc: "Rabta serves as a centralized, easy-to-use digital platform. We aim to bridge the gap between those who have lost someone or something and those who might have found them. By leveraging the power of public awareness and real-time mapping, we make the search process faster and more effective.",
        about_how_title: "How It Works",
        about_how_1: "<strong>Report:</strong> Users can quickly submit detailed reports about missing persons or lost items.",
        about_how_2: "<strong>Explore:</strong> The community can view active reports on an interactive map to see what is missing in their area.",
        about_how_3: "<strong>Connect:</strong> Finders can contact the reporters directly using the provided emergency contact information to facilitate a safe return.",
        about_tagline: "\"Because every connection matters.\"",
    },
    ur: {
        nav_home: "ہوم",
        nav_explore: "تلاش کریں",
        nav_report: "رپورٹ کریں",
        nav_admin: "ایڈمن",
        footer_desc: "پاکستان میں گمشدہ افراد اور اشیاء کی رپورٹنگ کے لیے کمیونٹی نیٹ ورک۔",
        footer_desc_short: "کمیونٹی سرچ نیٹ ورک",
        footer_about: "ہمارے بارے میں",
        footer_contact: "رابطہ کریں",
        footer_share: "سوشل شیئر",
        emergency_contacts: "ہنگامی رابطے",
        quick_links: "اہم لنکس",
        all_rights_reserved: "جملہ حقوق محفوظ ہیں۔",
        hero_title: "ملانا۔ تلاش کرنا۔ دوبارہ جوڑنا۔",
        hero_title_1: "ملانا۔",
        hero_title_2: "تلاش کرنا۔",
        hero_title_3: "دوبارہ جوڑنا۔",
        hero_subtitle: "گمشدہ اشیاء کی بازیابی اور گمشدہ افراد کو دوبارہ ملانے کے لیے پاکستان کا سب سے قابل اعتماد کمیونٹی نیٹ ورک۔",
        hero_search_placeholder: "گمشدہ افراد، اشیاء، یا مقامات تلاش کریں...",
        hero_badge: "پاکستان کی کمیونٹیز کی خدمت میں",
        search: "تلاش کریں",
        btn_report_missing: "گمشدہ شخص کی رپورٹ کریں",
        btn_report_lost: "گمشدہ شے کی رپورٹ کریں",
        btn_view_nearby: "میرے قریب رپورٹس دیکھیں",
        latest_reports: "تازہ ترین رپورٹس",
        status_missing: "گمشدہ",
        status_found: "مل گیا",
        status_closed: "بند",
        status_pending: "تصدیق زیر التواء",
        type_person: "شخص",
        type_item: "شے",
        dummy_search: "شہر، صوبہ، نام سے تلاش کریں...",
        form_title_missing: "گمشدہ شخص کی رپورٹ کریں",
        form_title_lost: "گمشدہ شے کی رپورٹ کریں",
        admin_dashboard: "ایڈمن ڈیش بورڈ",
        // Home
        home_missing_list: "گمشدہ افراد",
        home_items_list: "گمشدہ اور ملنے والی اشیاء",
        home_no_records: "کوئی ریکارڈ نہیں",
        call_edhi: "عیدھی 115",
        call_chhipa: "چھیپا 1020",
        call_police: "پولیس 15",
        age_label: "عمر: ",
        // Explore
        filter_all_types: "تمام اقسام",
        filter_missing_persons: "گمشدہ افراد",
        filter_lost_items: "گمشدہ اشیاء",
        filter_all_pakistan: "پورا پاکستان",
        filter_btn_apply: "لاگو کریں",
        map_popup_contact: "رابطہ کریں",
        // Report Form
        report_name: "نام:",
        report_age: "عمر:",
        report_gender: "جنس:",
        report_city: "شہر:",
        report_province: "صوبہ:",
        report_item_name: "شے کا نام:",
        report_category: "زمرہ:",
        report_last_seen: "آخری بار دیکھا گیا مقام:",
        report_description: "تفصیل:",
        report_emergency_contact: "ہنگامی رابطہ:",
        report_alt_contact: "متبادل رابطہ:",
        report_btn_submit: "رپورٹ جمع کروائیں",
        option_male: "مرد",
        option_female: "خاتون",
        option_other: "دیگر",
        placeholder_name: "علی خان",
        placeholder_age: "12",
        placeholder_city: "شہر دستی طور پر درج کریں",
        placeholder_item: "کالا بٹوہ",
        placeholder_specify: "براہ کرم واضح کریں...",
        placeholder_last_seen: "مثال کے طور پر گلبرگ، لاہور",
        placeholder_desc: "نیلی قمیض اور جینز پہنی ہوئی۔ آخری بار 10 اپریل کو دیکھا گیا۔",
        placeholder_phone: "0300-1234567",
        placeholder_alt_phone: "042-3456789",
        upload_btn: "تصویر اپ لوڈ کریں",
        // Categories
        cat_valuables: "قیمتی اشیاء / بٹوے",
        cat_electronics: "الیکٹرانکس / فون / لیپ ٹاپ",
        cat_documents: "دستاویزات / شناختی کارڈ",
        cat_jewelry: "زیورات / گھڑیاں",
        cat_bags: "بیگ / سامان",
        cat_keys: "چابیاں",
        cat_pets: "پالتو جانور",
        cat_vehicles: "گاڑیاں / سائیکلیں",
        cat_other: "دیگر",
        // Provinces
        prov_punjab: "پنجاب",
        prov_sindh: "سندھ",
        prov_kp: "خیبر پختونخوا",
        prov_khyber_pakhtunkhwa: "خیبر پختونخوا",
        prov_balochistan: "بلوچستان",
        prov_azad: "آزاد کشمیر",
        prov_azad_kashmir: "آزاد کشمیر",
        prov_gb: "گلگت بلتستان",
        prov_islamabad: "اسلام آباد",
        // Admin
        admin_subtitle: "رابطہ رپورٹس کے لیے ماڈریشن پینل",
        super_admin: "سپر ایڈمن",
        export_data: "ڈیٹا ایکسپورٹ کریں",
        total_reports: "کل رپورٹس",
        active_missing: "فعال گمشدہ",
        found_resolved: "مل گیا / حل شدہ",
        reports_by_province: "رپورٹس بلحاظ صوبہ",
        quick_actions: "فوری کارروائیاں",
        verify_users: "زیر التوا صارفین کی تصدیق کریں",
        broadcast_alert: "این جی اوز کو الرٹ بھیجیں",
        run_detection: "ڈپلیکیٹ امیج کا پتہ لگائیں",
        report_verification: "رپورٹ کی تصدیق اور ماڈریشن",
        th_id_date: "آئی ڈی / تاریخ",
        th_subject: "موضوع",
        th_location: "مقام",
        th_status: "حیثیت",
        th_actions: "کارروائیاں",
        search_id_name: "آئی ڈی یا نام تلاش کریں...",
        // About
        about_title: "رابطہ کے بارے میں",
        about_vision_title: "ہمارا وژن",
        about_vision_desc: "ایک محفوظ اور مربوط پاکستان بنانا جہاں کمیونٹی کی کوششوں سے گمشدہ افراد ان کے خاندانوں سے اور گمشدہ اشیاء ان کے مالکان سے دوبارہ مل سکیں۔",
        about_purpose_title: "ہمارا مقصد",
        about_purpose_desc: "رابطہ ایک مرکزی، استعمال میں آسان پلیٹ فارم کے طور پر کام کرتا ہے۔ ہمارا مقصد ان لوگوں کے درمیان رابطہ قائم کرنا ہے جنہوں نے کچھ یا کسی کو کھو دیا ہے اور جنہیں وہ شاید مل گیا ہو۔ عوامی بیداری اور ریئل ٹائم نقشہ جات کے ذریعے، ہم تلاش کے عمل کو تیز تر اور مؤثر بناتے ہیں۔",
        about_how_title: "یہ کیسے کام کرتا ہے",
        about_how_1: "<strong>رپورٹ کریں:</strong> صارفین گمشدہ افراد یا اشیاء کے بارے میں تفصیلی رپورٹس تیزی سے جمع کروا سکتے ہیں۔",
        about_how_2: "<strong>تلاش کریں:</strong> کمیونٹی انٹرایکٹو نقشے پر فعال رپورٹس دیکھ سکتی ہے کہ ان کے علاقے میں کیا گم ہے۔",
        about_how_3: "<strong>رابطہ کریں:</strong> پانے والے افراد دی گئی ہنگامی معلومات استعمال کر کے رپورٹ کرنے والوں سے براہ راست رابطہ کر سکتے ہیں تاکہ بحفاظت واپسی کو یقینی بنایا جا سکے۔",
        about_tagline: "\"کیونکہ ہر رابطہ اہم ہے۔\"",
    }
};

const rtlLanguages = ['ur', 'sd', 'ps', 'bal', 'pa'];

// Helper to get translated string programmatically
function t(key) {
    const lang = Store.getLanguage() || 'en';
    const dict = translations[lang] || translations['en'];
    return dict[key] || key;
}

function applyLanguage(lang, dispatchEvent = true) {
    const dict = translations[lang] || translations['en'];

    // Set Direction
    if (rtlLanguages.includes(lang)) {
        document.documentElement.setAttribute('dir', 'rtl');
        document.body.setAttribute('dir', 'rtl');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.body.setAttribute('dir', 'ltr');
    }

    document.documentElement.setAttribute('lang', lang);

    // Apply translations
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.setAttribute('placeholder', dict[key]);
            } else {
                el.innerHTML = dict[key];
            }
        }
    });

    // Notify of language change
    if (dispatchEvent) {
        document.dispatchEvent(new Event('languageChanged'));
    }
}

window.applyLanguage = applyLanguage;
window.translations = translations;
window.t = t;
