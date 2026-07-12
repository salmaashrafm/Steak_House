/**
 * Steak House - Core Client Application
 * Manages translations, page interactions, menu grid, Leaflet maps, and lead booking submission.
 */

// Translation dictionary for Arabic (Default) and English
const translations = {
    ar: {
        metaTitle: "ستيك هاوس الرياض | تجربة تناول لحوم فاخرة ومبتكرة",
        logoTitle: "ستيك هاوس",
        logoSubtitle: "STEAK HOUSE",
        
        // Navigation Links
        navHome: "الرئيسية",
        navServices: "خدماتنا",
        navMenu: "قائمتنا",
        navAbout: "عن الشركة",
        navLocations: "فروعنا",
        navGallery: "المعرض",
        navReserve: "الحجوزات",
        navBook: "احجز طاولتك",
        btnBookTable: "احجز طاولتك",
        
        // Hero Section
        heroBadge: "وجهة اللحوم الفاخرة بالرياض",
        heroTitle: "عراقة الطهي تلتقي بفن الشواء الحديث",
        heroSubtitle: "استمتع بتشكيلة فريدة من قطع لحم الواغيو والأنجوس الممتازة، المطهوة بلهب الفحم الطبيعي على أيدي طهاتنا المحترفين لتقديم نكهة لا تنسى.",
        heroCTA1: "احجز طاولتك الآن",
        heroCTA2: "استعرض قائمتنا",
        heroScroll: "اسحب للأسفل",

        // Services Section
        servicesBadge: "خدماتنا المتميزة",
        servicesTitle: "رعاية تفاصيل تجربتك الطهوية",
        servicesSubtitle: "نحن لا نقدم مجرد طعام، بل نصنع تجارب حسية فريدة ترضي شغف عشاق اللحوم الفاخرة.",
        s1Title: "ستيك واغيو وأنجوس فاخر",
        s1Desc: "أجود قطع اللحم المختارة بعناية والمعتقة رطباً أو جافاً لضمان قوام طري ونكهة غنية عميقة.",
        s2Title: "برجر الذواقة المبتكر",
        s2Desc: "تشكيلة برجر مفرومة طازجاً من لحم الأنجوس مع إضافات الصوص الخاصة والخبز المخبوز محلياً يومياً.",
        s3Title: "بوفيه السلطات الطازجة",
        s3Desc: "ألوان من الخضار والمقبلات العضوية المحضرة فوراً، مع تشكيلة واسعة من التتبيلات الحصرية لمطعمنا.",
        s4Title: "كوكتيلات موسمية مبتكرة",
        s4Desc: "قائمة مشروبات باردة وموكتيلات منعشة ممزوجة بالأعشاب الطبيعية والفواكه الاستوائية الطازجة.",
        s5Title: "وجبات خاصة بالأطفال",
        s5Desc: "خيارات لذيذة ومغذية متوازنة معدة خصيصاً لتناسب أذواق ضيوفنا الصغار في بيئة عائلية مرحة.",
        s6Title: "ضيافة الحفلات والمناسبات",
        s6Desc: "نقل تجربة ستيك هاوس الفاخرة إلى مناسباتكم الخاصة وحفلاتكم الخارجية بخدمة كاملة وتجهيزات راقية.",

        // Menu Filters
        menuBadge: "استمتع بالمذاق",
        menuTitle: "استكشف قائمتنا المختارة",
        menuSubtitle: "أطباق مميزة يتم تحضيرها بعناية وشغف لتلبي كافة التوقعات وترتقي بذوقك الطهوي.",
        mFilterAll: "الكل",
        mFilterSteaks: "قطع الستيك",
        mFilterBurgers: "برجر الذواقة",
        mFilterSeafood: "المأكولات البحرية",
        mFilterSides: "الأطباق الجانبية",
        btnBookMenuTable: "احجز طاولتك لتجربة هذه الأطباق",

        // About Us Section
        aboutBadge: "قصتنا ومصادرنا",
        aboutTitle: "التزامنا بالجودة يبدأ من المراعي الطبيعية",
        aboutDesc1: "منذ تأسيسنا في الرياض، حملنا على عاتقنا تقديم معايير جديدة للطهي والضيافة الفاخرة. نحن نؤمن بأن الستيك العظيم يبدأ من المصدر، لذلك نتعامل مباشرة مع أفضل مزارع تربية الماشية الأسترالية والأمريكية المعتمدة التي تغذى على الأعشاب والحبوب الطبيعية بالكامل.",
        aboutDesc2: "يتم تعتيق لحومنا رطباً وجافاً في غرف مخصصة ذات حرارة ورطوبة مضبوطة بدقة لمدة تتراوح بين 21 إلى 28 يوماً، مما يمنحها الطراوة والنكهة الغنية. وبدمج هذا الإرث مع روح التحول الثقافي والسياحي لرؤية المملكة 2030، نسعى لنكون الوجهة الأولى لعشاق اللحوم بالمنطقة.",
        aboutExpText: "عاماً من التميز",
        p1Title: "مصادر معتمدة 100%",
        p1Desc: "جميع اللحوم المستخدمة حلال وتخضع لأعلى معايير الرقابة الصحية والبيئية.",
        p2Title: "شواء بلهب الفحم",
        p2Desc: "نستخدم فحم السنديان الطبيعي لإضفاء تلك النكهة الدخانية التقليدية المميزة.",

        // Locations Map Section
        locationsBadge: "تفضل بزيارتنا",
        locationsTitle: "فروعنا في مدينة الرياض",
        locationsSubtitle: "اختر الفرع الأقرب إليك واستكشف تفاصيل الاتصال والاتجاهات لتجربة شواء استثنائية.",
        mapGetDirections: "الحصول على الاتجاهات",
        mapHours: "ساعات العمل:",
        mapAddress: "العنوان:",
        mapPhone: "الهاتف:",

        // Gallery Section
        galleryBadge: "معرض الأطباق",
        galleryTitle: "فن الطهي بالعدسة الفنية",
        gallerySubtitle: "لقطات فوتوغرافية عالية الدقة لأطباقنا المميزة وأجواء مطاعمنا الفاخرة لتأخذك في رحلة بصرية شهية.",

        // Reservation Form Section
        formBadge: "احجز الآن",
        formSectionTitle: "احجز طاولتك الفاخرة اليوم",
        formSectionDesc: "سواء كنت تخطط لعشاء عمل هام، لقاء رومانسي، أو مناسبة عائلية مميزة، قم بتعبئة النموذج وسيتولى فريقنا تنسيق كافة التفاصيل وتأكيد حجزك فوراً.",
        resStat1Title: "تأكيد حجز سريع",
        resStat1Desc: "نرد على طلبات الحجز خلال أقل من 15 دقيقة طوال أيام الأسبوع.",
        resStat2Title: "خدمات مخصصة VIP",
        resStat2Desc: "تجهيزات خاصة، كيك أعياد ميلاد، وقوائم تذوق مخصصة عند الطلب.",
        resStat3Title: "تواصل مباشر عبر واتساب",
        resStat3Desc: "إمكانية الاستفسار المباشر ومتابعة تعديل الحجوزات بسهولة تامة.",
        
        formName: "الاسم الكامل *",
        formPhone: "رقم الجوال * (+966)",
        formEmail: "البريد الإلكتروني *",
        formBranch: "الفرع المطلوب *",
        formBranchSelect: "-- اختر الفرع --",
        formDateTime: "تاريخ ووقت الموعد *",
        formCity: "المدينة والمنطقة *",
        formMessage: "ملاحظات خاصة أو طلبات (اختياري)",
        formSubmit: "تأكيد وإرسال طلب الحجز",
        formSubmitting: "جاري تأكيد الحجز...",
        
        optTahlia: "شارع التحلية / Tahlia St",
        optPrinceTurki: "طريق الأمير تركي / Prince Turki Rd",
        optRiyadhFront: "رياض فرونت / Riyadh Front",

        // Success Screen
        successTitle: "تم إرسال طلب الحجز بنجاح!",
        successDesc: "شكراً لاختيارك ستيك هاوس. تم استلام بياناتك وتوجيهها لفرعك المفضل. ستصلك رسالة تأكيد إلكترونية، وسنتصل بك لتأكيد الطاولة النهائية.",
        successWABtn: "تأكيد سريع عبر واتساب",
        successMenuBtn: "تصفح القائمة أثناء الانتظار",

        // Errors & Rate limit
        errNameReq: "الاسم مطلوب. يرجى إدخال اسمك الكامل.",
        errPhoneFormat: "يرجى إدخال رقم هاتف صحيح. مثال: 05xxxxxxxx أو 5xxxxxxxx",
        errEmailFormat: "يرجى إدخال بريد إلكتروني صحيح.",
        errBranchReq: "يرجى اختيار الفرع المطلوب.",
        errDateReq: "يرجى اختيار التاريخ والوقت.",
        errCityReq: "المدينة والمنطقة مطلوبة.",
        errRateLimit: "يرجى الانتظار 60 ثانية قبل تقديم طلب حجز آخر.",

        // Modal Specifics
        modalTitle: "حجز طاولة سريع",
        modalSubtitle: "يرجى تعبئة كافة التفاصيل المطلوبة وسنتواصل معك فوراً لتأكيد الحجز.",

        // Mobile Sticky Bar
        mbarHome: "الرئيسية",
        mbarMenu: "القائمة",
        mbarBook: "احجز الآن",

        // Footer & Contact Info
        fLinksTitle: "روابط سريعة",
        fContactTitle: "قنوات الاتصال",
        fHoursTitle: "ساعات العمل",
        ccPhone: "الهاتف الموحد",
        ccEmail: "البريد الإلكتروني",
        ccAddress: "المقر الرئيسي",
        ccAddressDetail: "طريق الأمير تركي الأول، المحمدية، الرياض، المملكة العربية السعودية",
        footerDesc: "سلسلة مطاعم راقية تقدم أجود أنواع ستيك اللحم البقري الممتاز وبرجر الذواقة المبتكر في الرياض. نلتزم بأعلى معايير الجودة والاستدامة تماشياً مع رؤية المملكة 2030.",
        footerRights: "جميع الحقوق محفوظة © 2026 ستيك هاوس. الرياض، المملكة العربية السعودية.",
        dayWeek: "السبت - الأربعاء",
        dayWeekend: "الخميس - الجمعة",
        daySalad: "بوفيه السلطات",
        navAdmin: "لوحة الإدارة",
        navAdminLink: "بوابة الإدارة",
        navPrivacy: "سياسة الخصوصية"
    },
    en: {
        metaTitle: "Steak House Riyadh | Premium & Modern Culinary Dining",
        logoTitle: "Steak House",
        logoSubtitle: "STEAK HOUSE",
        
        // Navigation Links
        navHome: "Home",
        navServices: "Services",
        navMenu: "Our Menu",
        navAbout: "About Us",
        navLocations: "Locations",
        navGallery: "Gallery",
        navReserve: "Reservations",
        navBook: "Book Table",
        btnBookTable: "Book Your Table",
        
        // Hero Section
        heroBadge: "Premium Steakhouse Destination in Riyadh",
        heroTitle: "Culinary Heritage Meets Modern Flame Grilling",
        heroSubtitle: "Indulge in our exquisite selection of prime grade Wagyu and Angus beef cuts, charbroiled over oak wood fire by master grillers for an unforgettable flavor.",
        heroCTA1: "Book Your Table Now",
        heroCTA2: "View Our Menu",
        heroScroll: "Scroll Down",

        // Services Section
        servicesBadge: "Our Services",
        servicesTitle: "Elevating Your Steak Experience",
        servicesSubtitle: "We do not just serve steaks; we curate culinary sensory memories that satisfy every steak connoisseur.",
        s1Title: "Prime Wagyu & Angus Steaks",
        s1Desc: "Hand-selected, USDA Prime and Australian Wagyu cuts, wet and dry-aged for rich flavor and maximum tenderness.",
        s2Title: "Gourmet Burgers Selection",
        s2Desc: "Freshly ground daily Angus patties on brioche buns with premium toppings and signature house sauces.",
        s3Title: "Fresh Salad Bar",
        s3Desc: "Organic crisp greens, house dressings, artisanal cheeses, and gourmet appetizers prepared fresh.",
        s4Title: "Seasonal Signature Mocktails",
        s4Desc: "Exotic botanical fruit blends, custom infused herbs, and cooling premium mocktails.",
        s5Title: "Kids' Gourmet Menu",
        s5Desc: "Fresh, healthy, and kid-approved plates crafted with the same culinary care for our junior diners.",
        s6Title: "Private Event Catering",
        s6Desc: "Bring our premium open-fire grilling station and upscale dining service straight to your events.",

        // Menu Filters
        menuBadge: "Savor The Taste",
        menuTitle: "Explore Our Curated Menu",
        menuSubtitle: "Handcrafted plates cooked to perfection matching the highest expectations of elite gourmands.",
        mFilterAll: "All",
        mFilterSteaks: "Steaks",
        mFilterBurgers: "Gourmet Burgers",
        mFilterSeafood: "Seafood",
        mFilterSides: "Sides",
        btnBookMenuTable: "Book Your Table to Experience These Dishes",

        // About Us Section
        aboutBadge: "Heritage & Sourcing",
        aboutTitle: "Uncompromising Quality Sourced from Natural Pastures",
        aboutDesc1: "Since our inception in Riyadh, we have set a new benchmark for luxury steak dining. We believe an exceptional steak begins at the source, which is why we partner directly with certified grass-fed and grain-finished Australian and American cattle ranches.",
        aboutDesc2: "Each cut is dry-aged for 21 to 28 days in custom-built chambers under strict thermal settings. Aligning this passion with the cultural transformation of Saudi Vision 2030, we strive to be Riyadh's ultimate steak destination.",
        aboutExpText: "Years of Excellence",
        p1Title: "100% Certified Sourcing",
        p1Desc: "All meats are fully Halal-certified and subjected to meticulous safety regulations.",
        p2Title: "Oak Wood Fire Grill",
        p2Desc: "Cooked over premium charcoal and hardwood logs to seal in rich, smoky flavors.",

        // Locations Map Section
        locationsBadge: "Visit Us",
        locationsTitle: "Our Branches in Riyadh",
        locationsSubtitle: "Find your nearest branch, get branch operating times, and access direct navigation links.",
        mapGetDirections: "Get Directions",
        mapHours: "Hours:",
        mapAddress: "Address:",
        mapPhone: "Phone:",

        // Gallery Section
        galleryBadge: "Food Photography",
        galleryTitle: "Gastronomy Captured in Art",
        gallerySubtitle: "High-resolution frames highlighting our premium dishes and upscale dining rooms.",

        // Reservation Form Section
        formBadge: "Reservation",
        formSectionTitle: "Book Your Fine Dining Table Today",
        formSectionDesc: "Whether planning an important business meeting, romantic dining, or a family gathering, fill in the form and our booking team will coordinate the details and confirm your reservation.",
        resStat1Title: "Quick Confirmation",
        resStat1Desc: "We confirm bookings within 15 minutes during operational hours.",
        resStat2Title: "VIP Custom Arrangements",
        resStat2Desc: "Special decorations, customized menus, and celebration cakes available upon request.",
        resStat3Title: "Direct WhatsApp Line",
        resStat3Desc: "Easily modify or coordinate table bookings with our direct reservations team.",
        
        formName: "Full Name *",
        formPhone: "Mobile Number * (+966)",
        formEmail: "Email Address *",
        formBranch: "Preferred Branch *",
        formBranchSelect: "-- Select Branch --",
        formDateTime: "Preferred Date & Time *",
        formCity: "City / Area *",
        formMessage: "Special Requests / Notes (Optional)",
        formSubmit: "Confirm Booking Request",
        formSubmitting: "Confirming booking...",
        
        optTahlia: "شارع التحلية / Tahlia St",
        optPrinceTurki: "طريق الأمير تركي / Prince Turki Rd",
        optRiyadhFront: "رياض فرونت / Riyadh Front",

        // Success Screen
        successTitle: "Reservation Request Received!",
        successDesc: "Thank you for choosing Steak House. Your booking request has been forwarded to the branch manager. A confirmation email has been sent, and we will contact you shortly.",
        successWABtn: "Chat Now on WhatsApp",
        successMenuBtn: "View Menu While Waiting",

        // Errors & Rate limit
        errNameReq: "Full name is required.",
        errPhoneFormat: "Invalid phone number. Must be a Saudi mobile number (e.g., 05xxxxxxxx or 5xxxxxxxx).",
        errEmailFormat: "Invalid email address format.",
        errBranchReq: "Please choose a branch.",
        errDateReq: "Please pick a date and time.",
        errCityReq: "City and area is required.",
        errRateLimit: "Please wait 60 seconds before submitting another booking request.",

        // Modal Specifics
        modalTitle: "Quick Booking Request",
        modalSubtitle: "Complete the form below and our team will get in touch with you immediately.",

        // Mobile Sticky Bar
        mbarHome: "Home",
        mbarMenu: "Menu",
        mbarBook: "Book Now",

        // Footer & Contact Info
        fLinksTitle: "Quick Links",
        fContactTitle: "Contact Channels",
        fHoursTitle: "Opening Hours",
        ccPhone: "Unified Phone",
        ccEmail: "Email Address",
        ccAddress: "Headquarters",
        ccAddressDetail: "Prince Turki Al Awwal Rd, Al Mohammadiyah, Riyadh, KSA",
        footerDesc: "A sophisticated restaurant chain in Riyadh specializing in premium Wagyu and Angus cuts, gourmet burgers, and luxury dining aligned with Saudi Vision 2030.",
        footerRights: "All Rights Reserved © 2026 Steak House. Riyadh, Saudi Arabia.",
        dayWeek: "Saturday - Wednesday",
        dayWeekend: "Thursday - Friday",
        daySalad: "Fresh Salad Bar",
        navAdmin: "Admin Panel",
        navAdminLink: "Admin Dashboard",
        navPrivacy: "Privacy Policy"
    }
};

// Database Connector Client using Supabase or Mock LocalStorage Fallback
class LeadDB {
    constructor() {
        this.key = 'website_leads';
        this.supabaseUrl = localStorage.getItem('supabase_url') || '';
        this.supabaseKey = localStorage.getItem('supabase_key') || '';
        this.supabaseClient = null;

        // Initialize Supabase Client if credentials are provided in localStorage
        if (this.supabaseUrl && this.supabaseKey && window.supabase) {
            try {
                this.supabaseClient = window.supabase.createClient(this.supabaseUrl, this.supabaseKey);
                console.log("Supabase Client initialized successfully.");
            } catch (e) {
                console.error("Failed to initialize Supabase client: ", e);
            }
        }

        // Setup local storage table fallback
        if (!localStorage.getItem(this.key)) {
            localStorage.setItem(this.key, JSON.stringify([]));
        }
    }

    async insert(lead) {
        // Enforce rate limiting: 60-second submission rate-limit per session
        const now = Date.now();
        const lastSubmission = parseInt(localStorage.getItem('last_submission_timestamp') || '0');
        if (now - lastSubmission < 60000) {
            throw new Error('RateLimit');
        }
        localStorage.setItem('last_submission_timestamp', now.toString());

        const newLead = {
            id: this.uuidv4(),
            created_at: new Date().toISOString(),
            status: 'New',
            ...lead
        };

        // If Supabase client is active, attempt to save to remote DB
        if (this.supabaseClient) {
            try {
                const { data, error } = await this.supabaseClient
                    .from('website_leads')
                    .insert([newLead])
                    .select();
                
                if (error) throw error;
                
                // Store a local copy as backup
                this.saveLocal(newLead);
                this.triggerNotifications(newLead);
                return { data, error: null };
            } catch (err) {
                console.warn("Supabase insert failed, falling back to LocalStorage:", err);
            }
        }

        // Fallback to local storage
        this.saveLocal(newLead);
        this.triggerNotifications(newLead);
        return { data: [newLead], error: null };
    }

    saveLocal(newLead) {
        const leads = JSON.parse(localStorage.getItem(this.key));
        leads.push(newLead);
        localStorage.setItem(this.key, JSON.stringify(leads));
    }

    async getLeads() {
        if (this.supabaseClient) {
            try {
                const { data, error } = await this.supabaseClient
                    .from('website_leads')
                    .select('*')
                    .order('created_at', { ascending: false });
                if (!error) return { data, error: null };
            } catch (err) {
                console.warn("Supabase fetch failed, loading LocalStorage data:", err);
            }
        }
        
        const leads = JSON.parse(localStorage.getItem(this.key));
        // Sort descending by default
        leads.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        return { data: leads, error: null };
    }

    async updateStatus(id, newStatus) {
        if (this.supabaseClient) {
            try {
                const { data, error } = await this.supabaseClient
                    .from('website_leads')
                    .update({ status: newStatus })
                    .eq('id', id)
                    .select();
                if (!error) {
                    this.updateLocalStatus(id, newStatus);
                    return { data, error: null };
                }
            } catch (err) {
                console.warn("Supabase update failed, updating LocalStorage:", err);
            }
        }

        this.updateLocalStatus(id, newStatus);
        return { data: { id, status: newStatus }, error: null };
    }

    updateLocalStatus(id, newStatus) {
        const leads = JSON.parse(localStorage.getItem(this.key));
        const index = leads.findIndex(l => l.id === id);
        if (index !== -1) {
            leads[index].status = newStatus;
            localStorage.setItem(this.key, JSON.stringify(leads));
        }
    }

    triggerNotifications(lead) {
        // Trigger simulation of SMTP Branded HTML Email and WhatsApp API Notification
        const timeStr = new Date(lead.preferred_date).toLocaleDateString() + ' ' + new Date(lead.preferred_date).toLocaleTimeString();
        
        console.log(
            `%c[WHATSAPP API] Message to +966 55 477 2166:\n"New Lead Received! Name: ${lead.name}, Phone: ${lead.phone}, Branch: ${lead.restaurant}, Date: ${timeStr}"`,
            'background: #25D366; color: white; padding: 6px; font-weight: bold; border-radius: 4px;'
        );
        
        console.log(
            `%c[SMTP EMAIL] To: ${lead.email}\nSubject: Table Reservation Confirmation - Steak House Riyadh\nBody:\n<html>\n  <body style="font-family: Arial, sans-serif; color: #1A1A1B; background-color: #F9F9F7; padding: 30px;">\n    <div style="max-width: 600px; margin: 0 auto; background-color: #1A1A1B; color: #F9F9F7; border: 1px solid #C5A059; border-radius: 6px; padding: 30px;">\n      <h2 style="color: #C5A059; text-align: center; border-bottom: 1px solid rgba(197,160,89,0.3); padding-bottom: 15px;">STEAK HOUSE</h2>\n      <p>Dear <strong>${lead.name}</strong>,</p>\n      <p>Thank you for choosing Steak House Riyadh. We have received your booking request details:</p>\n      <table style="width: 100%; border-collapse: collapse; margin: 20px 0; color: #F9F9F7;">\n        <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);"><td style="padding: 8px 0; font-weight: bold; color: #C5A059;">Branch:</td><td style="padding: 8px 0;">${lead.restaurant}</td></tr>\n        <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);"><td style="padding: 8px 0; font-weight: bold; color: #C5A059;">Preferred Time:</td><td style="padding: 8px 0;">${timeStr}</td></tr>\n        <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);"><td style="padding: 8px 0; font-weight: bold; color: #C5A059;">Area:</td><td style="padding: 8px 0;">${lead.city}</td></tr>\n        <tr><td style="padding: 8px 0; font-weight: bold; color: #C5A059;">Notes:</td><td style="padding: 8px 0;">${lead.message || '-'}</td></tr>\n      </table>\n      <p style="border-top: 1px solid rgba(197,160,89,0.3); padding-top: 15px; text-align: center; font-size: 0.9rem; color: rgba(255,255,255,0.7);">Our branch manager will contact you at <strong>${lead.phone}</strong> shortly to finalize the reservation.</p>\n    </div>\n  </body>\n</html>`,
            'background: #C5A059; color: #1A1A1B; padding: 6px; font-weight: bold; border-radius: 4px;'
        );
    }

    uuidv4() {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            const r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }
}

// Menu Items Dataset (High-res WebP Unsplash items)
const menuItems = [
    {
        id: "steaks-1",
        titleAr: "ستيك تومهاوك معتق",
        titleEn: "Dry-Aged Tomahawk",
        descAr: "قطعة تومهاوك لحم بقري معظمة فاخرة بوزن 1.2 كجم، معتقة جافاً لـ 28 يوماً، مشوية على الفحم وتُقدم بملح البحر المدخن وبودرة الذهب.",
        descEn: "1.2kg bone-in prime beef Tomahawk, dry-aged for 28 days, charbroiled over oak wood fire, served with sea salt and gold flakes.",
        price: "420 SAR",
        category: "steaks",
        tagAr: "واغيو مميز",
        tagEn: "Wagyu Prime",
        img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: "steaks-2",
        titleAr: "فيليه مينيون واغيو",
        titleEn: "Wagyu Filet Mignon",
        descAr: "أكثر القطع طراوة وذوباناً في الفم، تُحضر من لحم واغيو أسترالي فاخر (ماربلينج 7+)، مشوية بدقة حسب طلبك وتُقدم بصوص زبدة الثوم والأعشاب.",
        descEn: "The most tender cut, Australian Wagyu MS7+ fillet grilled to your specification and basted with garlic-herb compound butter.",
        price: "295 SAR",
        category: "steaks",
        tagAr: "طري جداً",
        tagEn: "Super Tender",
        img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: "steaks-3",
        titleAr: "ريب آي أنجوس مدخن",
        titleEn: "Smoked Angus Ribeye",
        descAr: "ريب آي أنجوس أمريكي معتق رطباً (300 جرام)، مشوي بعناية مع نكهة التدخين المميزة المكتسبة من فحم السنديان الطبيعي.",
        descEn: "300g juicy wet-aged Certified Angus Beef ribeye, grilled over natural oak wood charcoal for deep smoky flavor.",
        price: "245 SAR",
        category: "steaks",
        tagAr: "نكهة غنية",
        tagEn: "Rich Flavor",
        img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: "burgers-1",
        titleAr: "برجر الكمأة والذهب (تروفل)",
        titleEn: "Imperial Truffle & Gold Burger",
        descAr: "شريحة لحم واغيو مفرومة طازجاً، مغطاة بجبنة البروفولون السويسرية الذائبة، شرائح فطر الكمأة السوداء وصوص الترافل الغني بخبز البريوش المعزز بالذهب.",
        descEn: "Freshly ground Wagyu beef patty, melted swiss provolone cheese, shaved black truffle, and rich truffle sauce on a gold-dusted brioche bun.",
        price: "95 SAR",
        category: "burgers",
        tagAr: "برجر فاخر",
        tagEn: "Luxury Burger",
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: "burgers-2",
        titleAr: "برجر سموك هاوس الكلاسيكي",
        titleEn: "Classic Smoke House Burger",
        descAr: "شريحة لحم أنجوس فاخرة، مغطاة بلحم بقري مقدد مقرمش، حلقات البصل المقرمشة، جبن شيدر طبيعي معتق، وصوص الباربيكيو المدخن الحار.",
        descEn: "Premium Angus patty, crispy beef bacon, fried onion rings, sharp melted cheddar cheese, and signature smoky BBQ sauce.",
        price: "80 SAR",
        category: "burgers",
        tagAr: "البرجر الأكثر مبيعاً",
        tagEn: "Bestseller",
        img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: "seafood-1",
        titleAr: "لوبستر ذيل مشوي",
        titleEn: "Grilled Lobster Tail",
        descAr: "ذيل لوبستر جامبو مشوي على اللهب، متبل بالليمون، الثوم الطازج، البقدونس والزبدة المذابة، يُقدم مع بوفيه سلطة الخضار.",
        descEn: "Flame-grilled jumbo cold-water lobster tail basted in lemon, fresh garlic, parsley and warm melted butter.",
        price: "185 SAR",
        category: "seafood",
        tagAr: "بحري طازج",
        tagEn: "Fresh Catch",
        img: "https://images.unsplash.com/photo-1553618551-fba689030290?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: "seafood-2",
        titleAr: "سلمون بلهب الخشب",
        titleEn: "Cedar-Planked Salmon",
        descAr: "شريحة سلمون نرويجي طازجة مشوية ببطء على ألواح خشب الأرز لإضفاء نكهة عطرية دخانية، تُقدم بصلصة المستردة والعسل البري.",
        descEn: "Norwegian salmon fillet roasted on cedar wood plank for dynamic infusion of aromatic wood smoke, glazed with honey-mustard.",
        price: "140 SAR",
        category: "seafood",
        tagAr: "صحي ومغذي",
        tagEn: "Healthy Option",
        img: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: "sides-1",
        titleAr: "بطاطس ترافل بارميزان",
        titleEn: "Truffle Parmesan Fries",
        descAr: "أصابع البطاطس الذهبية المقرمشة المقاطعة يدوياً، مرشوشة بزيت الكمأة العطري، بقدونس مفروم وجبن البارميزان المعتق.",
        descEn: "Crisp hand-cut golden fries tossed in rich truffle oil, grated aged parmesan, and fresh chopped parsley.",
        price: "35 SAR",
        category: "sides",
        tagAr: "جانبي مفضل",
        tagEn: "Crowd Favorite",
        img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600"
    },
    {
        id: "sides-2",
        titleAr: "ماك أند شيز بالجبنة المعتقة",
        titleEn: "Smoked Mac & Cheese",
        descAr: "معكرونة غنية بصلصة كريمية من 4 أنواع أجبان معتقة ومدخنة، مخبوزة بطبقة مقرمشة من البانكو في فرن الحطب.",
        descEn: "Creamy macaroni baked in a luxurious skillet with 4 varieties of premium smoked cheeses and crispy panko crust.",
        price: "40 SAR",
        category: "sides",
        tagAr: "كريمي غني",
        tagEn: "Rich & Creamy",
        img: "https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?auto=format&fit=crop&q=80&w=600"
    }
];

// Branches Dataset for Riyadh Map Markers
const branchData = [
    {
        id: "branch-tahlia",
        nameAr: "فرع شارع التحلية",
        nameEn: "Tahlia St Branch",
        lat: 24.6983,
        lng: 46.6853,
        addressAr: "شارع التحلية، حي العليا، الرياض",
        addressEn: "Al Tahlia Street, Al Olaya, Riyadh",
        phone: "+966 55 477 2166",
        hoursAr: "12:00 مساءً - 12:00 منتصف الليل",
        hoursEn: "12:00 PM - 12:00 AM",
        directionsLink: "https://maps.google.com/?q=24.6983,46.6853"
    },
    {
        id: "branch-turki",
        nameAr: "فرع طريق الأمير تركي الأول",
        nameEn: "Prince Turki Rd Branch",
        lat: 24.7214,
        lng: 46.6341,
        addressAr: "طريق الأمير تركي بن عبدالعزيز الأول، حي المحمدية، الرياض",
        addressEn: "Prince Turki Ibn Abdulaziz Al Awwal Rd, Al Mohammadiyah, Riyadh",
        phone: "+966 55 477 2166",
        hoursAr: "12:00 مساءً - 01:00 صباحاً",
        hoursEn: "12:00 PM - 01:00 AM",
        directionsLink: "https://maps.google.com/?q=24.7214,46.6341"
    },
    {
        id: "branch-front",
        nameAr: "فرع رياض فرونت (روشن فرونت)",
        nameEn: "Riyadh Front Branch",
        lat: 24.8432,
        lng: 46.7329,
        addressAr: "طريق المطار، روشن فرونت، الرياض",
        addressEn: "Airport Road, Roshn Front, Riyadh",
        phone: "+966 55 477 2166",
        hoursAr: "12:00 مساءً - 01:00 صباحاً",
        hoursEn: "12:00 PM - 01:00 AM",
        directionsLink: "https://maps.google.com/?q=24.8432,46.7329"
    }
];

// Gallery Images
const galleryData = [
    { titleAr: "تحضير شواء الستيك", titleEn: "Wood Fire Searing", categoryAr: "المطبخ", categoryEn: "Kitchen", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600" },
    { titleAr: "فيليه مينيون مع ترافل", titleEn: "Truffle Filet Mignon", categoryAr: "الأطباق", categoryEn: "Plates", img: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=600" },
    { titleAr: "جلسات فرع الأمير تركي", titleEn: "Prince Turki Rd Interior", categoryAr: "الأجواء", categoryEn: "Ambiance", img: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=600" },
    { titleAr: "برجر الذواقة المزدوج", titleEn: "Double Gourmet Burger", categoryAr: "الأطباق", categoryEn: "Plates", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600" },
    { titleAr: "ذيل اللوبستر الذهبي", titleEn: "Seared Lobster Tail", categoryAr: "البحريات", categoryEn: "Seafood", img: "https://images.unsplash.com/photo-1553618551-fba689030290?auto=format&fit=crop&q=80&w=600" },
    { titleAr: "موكتيل الرمان والريحان", titleEn: "Pomegranate Basil Mocktail", categoryAr: "المشروبات", categoryEn: "Drinks", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600" }
];

class AppController {
    constructor() {
        this.currentLang = localStorage.getItem('steakhouse_lang') || 'ar'; // default Arabic
        this.db = new LeadDB();
        
        // Put database helper on global window so admin.js can fetch it easily
        window.LeadDB = this.db;

        this.map = null;
        this.mapMarkers = {};
        
        this.init();
    }

    init() {
        this.applyLanguage(this.currentLang);
        this.setupHeaderScroll();
        this.setupMobileMenu();
        this.setupParallax();
        this.renderMenuGrid('all');
        this.setupMenuFilters();
        this.renderGalleryGrid();
        this.setupMap();
        this.setupModals();
        this.setupForms();
        this.setupActiveNavigation();
    }

    applyLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('steakhouse_lang', lang);

        const htmlNode = document.documentElement;
        htmlNode.setAttribute('lang', lang);
        
        if (lang === 'ar') {
            htmlNode.setAttribute('dir', 'rtl');
        } else {
            htmlNode.setAttribute('dir', 'ltr');
        }

        // Apply translations to data-i18n attributes
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    el.placeholder = translations[lang][key];
                } else if (el.tagName === 'SELECT') {
                    // Placeholders of select fields are handled separately
                } else {
                    el.innerHTML = translations[lang][key];
                }
            }
        });

        // Translate SEO header titles and descriptions
        const docTitle = document.querySelector('title');
        const docMetaDesc = document.querySelector('meta[name="description"]');
        if (docTitle) docTitle.textContent = translations[lang].metaTitle;
        if (docMetaDesc) docMetaDesc.setAttribute('content', lang === 'ar' 
            ? "ستيك هاوس الرياض - يقدم أجود قطع اللحم الفاخرة، برجر الذواقة، وتجربة طعام استثنائية وباقة خدمات راقية في قلب الرياض، المملكة العربية السعودية. احجز طاولتك الآن."
            : "Steak House Riyadh - Serves the finest cuts of premium beef, gourmet burgers, and an elevated dining experience in Riyadh, Saudi Arabia. Book your table now."
        );

        // Toggle button text representation
        const toggleBtn = document.getElementById('lang-toggle-btn');
        if (toggleBtn) {
            toggleBtn.innerHTML = lang === 'ar'
                ? '<i class="fa-solid fa-globe"></i> English'
                : '<i class="fa-solid fa-globe"></i> العربية';
        }

        // Adjust select option placeholders
        const selects = document.querySelectorAll('.branch-select');
        selects.forEach(select => {
            const firstOpt = select.options[0];
            if (firstOpt) {
                firstOpt.text = translations[lang].formBranchSelect;
            }
        });

        // Re-render components with translated content
        this.renderMenuGrid(this.activeCategory || 'all');
        this.renderGalleryGrid();
        this.renderBranchesList();
        this.updateMapPopups();
    }

    toggleLanguage() {
        const nextLang = this.currentLang === 'ar' ? 'en' : 'ar';
        this.applyLanguage(nextLang);
    }

    setupHeaderScroll() {
        const header = document.querySelector('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    setupMobileMenu() {
        const burger = document.getElementById('burger-menu-btn');
        const nav = document.getElementById('nav-menu');
        
        burger.addEventListener('click', (e) => {
            e.stopPropagation();
            burger.classList.toggle('open');
            nav.classList.toggle('open');
        });

        // Close when clicking nav links
        const navLinks = nav.querySelectorAll('ul li a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('open');
                nav.classList.remove('open');
            });
        });

        // Close when clicking anywhere outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !burger.contains(e.target)) {
                burger.classList.remove('open');
                nav.classList.remove('open');
            }
        });
    }

    setupParallax() {
        const bg = document.getElementById('hero-bg');
        window.addEventListener('scroll', () => {
            if (bg) {
                const offset = window.scrollY;
                bg.style.transform = `translateY(${offset * 0.4}px)`;
            }
        });
    }

    renderMenuGrid(category) {
        this.activeCategory = category;
        const container = document.getElementById('menu-grid-container');
        if (!container) return;

        container.innerHTML = '';
        const itemsToRender = category === 'all' 
            ? menuItems 
            : menuItems.filter(item => item.category === category);

        itemsToRender.forEach(item => {
            const card = document.createElement('div');
            card.className = `menu-item`;
            card.setAttribute('data-category', item.category);

            const title = this.currentLang === 'ar' ? item.titleAr : item.titleEn;
            const desc = this.currentLang === 'ar' ? item.descAr : item.descEn;
            const tag = this.currentLang === 'ar' ? item.tagAr : item.tagEn;

            card.innerHTML = `
                <div class="menu-img-wrapper">
                    <img src="${item.img}" alt="${title}" loading="lazy">
                    <span class="menu-badge">${tag}</span>
                </div>
                <div class="menu-details">
                    <div class="menu-header-row">
                        <h3 class="menu-item-title">${title}</h3>
                        <span class="menu-item-price">${item.price}</span>
                    </div>
                    <p class="menu-item-desc">${desc}</p>
                    <div class="menu-footer-row">
                        <span class="menu-tag">${item.category.toUpperCase()}</span>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }

    setupMenuFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.getAttribute('data-filter');
                this.renderMenuGrid(filter);
            });
        });
    }

    renderGalleryGrid() {
        const container = document.getElementById('gallery-grid-container');
        if (!container) return;

        container.innerHTML = '';
        galleryData.forEach(item => {
            const card = document.createElement('div');
            card.className = 'gallery-item';

            const title = this.currentLang === 'ar' ? item.titleAr : item.titleEn;
            const cat = this.currentLang === 'ar' ? item.categoryAr : item.categoryEn;

            card.innerHTML = `
                <img src="${item.img}" alt="${title}" loading="lazy">
                <div class="gallery-overlay">
                    <h4 class="gallery-item-title">${title}</h4>
                    <span class="gallery-item-category">${cat}</span>
                </div>
            `;
            container.appendChild(card);
        });
    }

    setupMap() {
        const defaultLat = 24.7214;
        const defaultLng = 46.6853;

        // Initialize Leaflet Map
        this.map = L.map('leaflet-map', {
            scrollWheelZoom: false,
            zoomControl: true
        }).setView([defaultLat, defaultLng], 11);

        // Dark theme map tiles from CartoDB
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(this.map);

        // Customize marker icon to match brushed gold theme (#C5A059)
        const goldIcon = L.divIcon({
            html: '<div style="background-color: #C5A059; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; color: white;"><i class="fa-solid fa-fire-burner" style="font-size: 9px;"></i></div>',
            className: 'custom-leaflet-marker',
            iconSize: [24, 24],
            iconAnchor: [12, 12]
        });

        // Add markers
        branchData.forEach(branch => {
            const marker = L.marker([branch.lat, branch.lng], { icon: goldIcon }).addTo(this.map);
            this.mapMarkers[branch.id] = marker;
            
            // Set dynamic popup content
            marker.bindPopup('');
            this.updateSinglePopup(branch);
        });

        this.renderBranchesList();
    }

    renderBranchesList() {
        const container = document.getElementById('branches-list-container');
        if (!container) return;

        container.innerHTML = '';
        branchData.forEach(branch => {
            const card = document.createElement('div');
            card.className = `branch-selector-card ${branch.id === 'branch-turki' ? 'active' : ''}`;
            card.id = `select-${branch.id}`;

            const name = this.currentLang === 'ar' ? branch.nameAr : branch.nameEn;
            const address = this.currentLang === 'ar' ? branch.addressAr : branch.addressEn;
            const hours = this.currentLang === 'ar' ? branch.hoursAr : branch.hoursEn;

            card.innerHTML = `
                <div class="branch-card-header">
                    <span class="branch-name">${name}</span>
                    <span class="branch-badge">Riyadh</span>
                </div>
                <div class="branch-detail-row">
                    <i class="fa-solid fa-location-dot"></i>
                    <span>${address}</span>
                </div>
                <div class="branch-detail-row">
                    <i class="fa-solid fa-clock"></i>
                    <span>${hours}</span>
                </div>
                <div class="branch-detail-row">
                    <i class="fa-solid fa-phone"></i>
                    <span>${branch.phone}</span>
                </div>
            `;

            card.addEventListener('click', () => {
                document.querySelectorAll('.branch-selector-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                this.focusBranch(branch.id);
            });

            container.appendChild(card);
        });
    }

    focusBranch(branchId) {
        const branch = branchData.find(b => b.id === branchId);
        if (branch && this.map) {
            this.map.setView([branch.lat, branch.lng], 14, { animate: true, duration: 1 });
            const marker = this.mapMarkers[branchId];
            if (marker) {
                marker.openPopup();
            }
        }
    }

    updateSinglePopup(branch) {
        const marker = this.mapMarkers[branch.id];
        if (!marker) return;

        const name = this.currentLang === 'ar' ? branch.nameAr : branch.nameEn;
        const address = this.currentLang === 'ar' ? branch.addressAr : branch.addressEn;
        const hours = this.currentLang === 'ar' ? branch.hoursAr : branch.hoursEn;
        const labelAddress = translations[this.currentLang].mapAddress;
        const labelHours = translations[this.currentLang].mapHours;
        const labelPhone = translations[this.currentLang].mapPhone;
        const labelDirections = translations[this.currentLang].mapGetDirections;

        const popupContent = `
            <div class="map-popup-header">${name}</div>
            <div class="map-popup-body">
                <strong>${labelAddress}</strong> ${address}<br>
                <strong>${labelHours}</strong> ${hours}<br>
                <strong>${labelPhone}</strong> ${branch.phone}<br>
                <a href="${branch.directionsLink}" target="_blank" class="map-popup-link">
                    <i class="fa-solid fa-diamond-turn-right"></i> ${labelDirections}
                </a>
            </div>
        `;
        marker.setPopupContent(popupContent);
    }

    updateMapPopups() {
        branchData.forEach(branch => this.updateSinglePopup(branch));
    }

    setupModals() {
        const modal = document.getElementById('booking-modal');
        const closeBtn = document.getElementById('close-modal-btn');
        const triggers = document.querySelectorAll('.trigger-booking');

        triggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('open');
                
                // Prefill date-time with default current local time plus 24 hours
                const dateInputs = modal.querySelectorAll('input[type="datetime-local"]');
                dateInputs.forEach(input => {
                    const tomorrow = new Date();
                    tomorrow.setHours(tomorrow.getHours() + 24);
                    // format as YYYY-MM-DDThh:mm
                    const localISO = tomorrow.toISOString().substring(0, 16);
                    input.value = localISO;
                });
            });
        });

        closeBtn.addEventListener('click', () => {
            modal.classList.remove('open');
            this.resetForm('modal-booking-form', 'modal-success-box');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('open');
                this.resetForm('modal-booking-form', 'modal-success-box');
            }
        });
    }

    setupForms() {
        const inlineForm = document.getElementById('inline-booking-form');
        const modalForm = document.getElementById('modal-booking-form');

        // Set default datetime to tomorrow
        const tomorrow = new Date();
        tomorrow.setHours(tomorrow.getHours() + 24);
        const tomorrowStr = tomorrow.toISOString().substring(0, 16);
        
        const inlineDate = document.getElementById('inline-datetime');
        if (inlineDate) inlineDate.value = tomorrowStr;

        if (inlineForm) {
            inlineForm.addEventListener('submit', (e) => this.handleFormSubmit(e, 'inline'));
            this.bindRealtimeValidation('inline');
        }

        if (modalForm) {
            modalForm.addEventListener('submit', (e) => this.handleFormSubmit(e, 'modal'));
            this.bindRealtimeValidation('modal');
        }
    }

    bindRealtimeValidation(prefix) {
        const nameField = document.getElementById(`${prefix}-name`);
        const phoneField = document.getElementById(`${prefix}-phone`);
        const emailField = document.getElementById(`${prefix}-email`);
        const branchField = document.getElementById(`${prefix}-restaurant`);
        const dateField = document.getElementById(`${prefix}-datetime`);
        const cityField = document.getElementById(`${prefix}-city`);

        nameField.addEventListener('input', () => this.validateField(nameField, prefix, 'errNameReq', val => val.trim().length > 0));
        phoneField.addEventListener('input', () => this.validateField(phoneField, prefix, 'errPhoneFormat', val => /^(5\d{8}|05\d{8})$/.test(val.trim())));
        emailField.addEventListener('input', () => this.validateField(emailField, prefix, 'errEmailFormat', val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())));
        branchField.addEventListener('change', () => this.validateField(branchField, prefix, 'errBranchReq', val => val !== ''));
        dateField.addEventListener('change', () => this.validateField(dateField, prefix, 'errDateReq', val => val !== ''));
        cityField.addEventListener('input', () => this.validateField(cityField, prefix, 'errCityReq', val => val.trim().length > 0));
    }

    validateField(field, prefix, errorKey, checkFn) {
        const errSpan = document.getElementById(`err-${prefix}-${field.id.split('-').pop()}`);
        if (!checkFn(field.value)) {
            field.classList.add('invalid');
            errSpan.textContent = translations[this.currentLang][errorKey];
            return false;
        } else {
            field.classList.remove('invalid');
            errSpan.textContent = '';
            return true;
        }
    }

    async handleFormSubmit(e, prefix) {
        e.preventDefault();
        
        const form = document.getElementById(`${prefix}-booking-form`);
        const successBox = document.getElementById(`${prefix}-success-box`);
        const submitBtn = document.getElementById(`${prefix}-submit-btn`);
        const rateErrorBox = document.getElementById(`${prefix}-form-rate-error`);

        // Check Honeypot spam field
        const honeypot = document.getElementById(`${prefix}-honeypot`).value;
        if (honeypot.length > 0) {
            console.warn("Honeypot filled! Reverting spam request.");
            form.style.display = 'none';
            successBox.style.display = 'block';
            return;
        }

        // Validate all fields again
        const nameField = document.getElementById(`${prefix}-name`);
        const phoneField = document.getElementById(`${prefix}-phone`);
        const emailField = document.getElementById(`${prefix}-email`);
        const branchField = document.getElementById(`${prefix}-restaurant`);
        const dateField = document.getElementById(`${prefix}-datetime`);
        const cityField = document.getElementById(`${prefix}-city`);
        const messageField = document.getElementById(`${prefix}-message`);

        const isNameValid = this.validateField(nameField, prefix, 'errNameReq', val => val.trim().length > 0);
        const isPhoneValid = this.validateField(phoneField, prefix, 'errPhoneFormat', val => /^(5\d{8}|05\d{8})$/.test(val.trim()));
        const isEmailValid = this.validateField(emailField, prefix, 'errEmailFormat', val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()));
        const isBranchValid = this.validateField(branchField, prefix, 'errBranchReq', val => val !== '');
        const isDateValid = this.validateField(dateField, prefix, 'errDateReq', val => val !== '');
        const isCityValid = this.validateField(cityField, prefix, 'errCityReq', val => val.trim().length > 0);

        if (!isNameValid || !isPhoneValid || !isEmailValid || !isBranchValid || !isDateValid || !isCityValid) {
            return;
        }

        // Show loading state
        submitBtn.disabled = true;
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.textContent = translations[this.currentLang].formSubmitting;
        rateErrorBox.style.display = 'none';

        // Prepare phone structure (enforce +966 with no leading 0)
        let rawPhone = phoneField.value.trim();
        if (rawPhone.startsWith('0')) {
            rawPhone = rawPhone.substring(1);
        }

        const leadData = {
            name: nameField.value.trim(),
            phone: `+966${rawPhone}`,
            email: emailField.value.trim(),
            restaurant: branchField.value,
            preferred_date: dateField.value,
            city: cityField.value.trim(),
            message: messageField.value.trim()
        };

        try {
            const { error } = await this.db.insert(leadData);
            if (error) throw error;

            // Success state handling
            form.style.display = 'none';
            successBox.style.display = 'block';
            
            // Adjust WA button pre-filled text in success panel
            const waLink = successBox.querySelector('.btn-whatsapp');
            if (waLink) {
                const message = encodeURIComponent(`Hello Steak House, I would like to inquire about my reservation booking. Name: ${leadData.name} - Branch: ${leadData.restaurant} - Date: ${leadData.preferred_date}`);
                waLink.href = `https://wa.me/966554772166?text=${message}`;
            }

        } catch (err) {
            console.error("Submission failed:", err);
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;

            if (err.message === 'RateLimit') {
                rateErrorBox.textContent = translations[this.currentLang].errRateLimit;
                rateErrorBox.style.display = 'block';
            } else {
                alert(`Error: ${err.message}`);
            }
        }
    }

    resetForm(formId, successBoxId) {
        const form = document.getElementById(formId);
        const successBox = document.getElementById(successBoxId);
        const submitBtn = form.querySelector('button[type="submit"]');

        if (form && successBox) {
            form.reset();
            form.style.display = 'block';
            successBox.style.display = 'none';
            submitBtn.disabled = false;
            submitBtn.innerHTML = translations[this.currentLang].formSubmit;

            // Clean errors
            const inputs = form.querySelectorAll('.form-control');
            inputs.forEach(input => input.classList.remove('invalid'));

            const errSpans = form.querySelectorAll('.field-error');
            errSpans.forEach(span => span.textContent = '');
            
            const rateError = form.querySelector('.rate-limit-error');
            if (rateError) rateError.style.display = 'none';
        }
    }

    setupActiveNavigation() {
        // Manage active link highlight in header on scroll
        const sections = document.querySelectorAll('section');
        const navLi = document.querySelectorAll('nav ul li');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (window.scrollY >= sectionTop - 120) {
                    current = section.getAttribute('id');
                }
            });

            navLi.forEach(li => {
                li.classList.remove('active');
                const link = li.querySelector('a');
                if (link && link.getAttribute('href') === `#${current}`) {
                    li.classList.add('active');
                }
            });
            
            // Sync mobile sticky bar links
            const mobileLinks = document.querySelectorAll('.bottom-bar-item');
            mobileLinks.forEach(mLink => {
                mLink.classList.remove('active');
                if (mLink.getAttribute('href') === `#${current}`) {
                    mLink.classList.add('active');
                }
            });
        });
    }
}

// Start application client controllers
document.addEventListener('DOMContentLoaded', () => {
    window.App = new AppController();
});
