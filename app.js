/**
 * Steak House - Core Client Application
 * Manages translations, page interactions, menu grid, Leaflet maps, and lead booking submission.
 */

// Translation dictionary for Arabic (Default) and English
const translations = {
    ar: {
        metaTitle: "ستيك هاوس السعودية | تجربة تناول لحوم فاخرة ومبتكرة",
        logoTitle: "ستيك هاوس",
        logoSubtitle: "STEAK HOUSE",
        
        // Navigation Links
        navHome: "الرئيسية",
        navServices: "خدماتنا",
        navMenu: "قائمتنا",
        navAbout: "عن الشركة",
        navEvents: "المناسبات الخاصة",
        navLocations: "فروعنا",
        navGallery: "المعرض",
        navReserve: "الحجوزات",
        navBook: "احجز طاولتك",
        btnBookTable: "احجز طاولتك",
        
        // Hero Section
        heroBadge: "وجهة اللحوم الفاخرة في المملكة العربية السعودية",
        heroTitle: "عراقة الطهي تلتقي بفن الشواء الحديث",
        heroSubtitle: "استمتع بتشكيلة فريدة من قطع لحم الواغيو والأنجوس الممتازة، المطهوة بلهب الفحم الطبيعي على أيدي طهاتنا المحترفين لتقديم نكهة لا تنسى.",
        heroCTA1: "احجز طاولتك الآن / Book Now",
        heroCTA2: "استعرض قائمتنا / View Menu",
        heroScroll: "اسحب للأسفل",
        heroFormTitle: "احجز طاولتك الآن",

        // Services Section
        servicesBadge: "خدماتنا المتميزة",
        servicesTitle: "رعاية تفاصيل تجربتك الطهوية",
        servicesSubtitle: "نحن لا نقدم مجرد طعام، بل نصنع تجارب حسية فريدة ترضي شغف عشاق اللحوم الفاخرة.",
        s1Title: "قطع واغيو ويو إس دي إيه برايم الفاخرة",
        s1Desc: "أجود قطع لحوم الواغيو والـ USDA Prime المعتقة بعناية لتقديم مذاق غني وطراوة لا تضاهى.",
        s2Title: "شواء الحطب المميز",
        s2Desc: "طهي اللحوم بلهب فحم السنديان الطبيعي لإكسابها نكهة دخانية أصيلة ولذيثة.",
        s3Title: "غرف طعام خاصة لفعاليات الشركات",
        s3Desc: "مساحات وتجهيزات راقية تضمن الخصوصية وتلبي احتياجات اجتماعات ومناسبات أعمالكم.",
        s4Title: "ضيافة خاصة للمناسبات المنزلية",
        s4Desc: "نقل تجربة الشواء الفاخرة مباشرة إلى تجمعاتكم العائلية الخاصة بخدمة متكاملة واحترافية.",
        s5Title: "بار موكتيل مبتكر",
        s5Desc: "تشكيلة مختارة من المشروبات المبتكرة والموكتيلات المنعشة المعدة بأيدي خبراء مزج النكهات.",

        // Private Events Section
        eventsBadge: "المناسبات والضيافة / Private Events",
        eventsTitle: "فعالياتكم الخاصة بلمسة طهي راقية",
        eventsDesc: "نقدم غرف طعام خاصة ومجهزة بأحدث التقنيات لفعاليات الشركات وغداء العمل، بالإضافة إلى خدمات الضيافة الخارجية المتكاملة لحفلاتكم ومناسباتكم المنزلية. نحن ننقل تجربة الشواء باللهب الحي إلى مكانكم المفضل.",
        eventsCTA: "اطلب خدمة الضيافة / Order Catering",
        ef1: "قوائم طعام وتذوق مخصصة للضيوف",
        ef2: "غرف طعام معزولة صوتياً وتجهيزات صوت وبث",
        ef3: "طهاة شواء شرفيون لتقديم العرض الحي بموقعكم",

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
        locationsTitle: "فروعنا في المملكة",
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
        formInterest: "الاهتمام المطلوب *",
        formInterestSelect: "-- اختر نوع الاهتمام --",
        formDateTime: "تاريخ ووقت الموعد *",
        formCity: "فرع المطعم المطلوب *",
        formCitySelect: "-- اختر الفرع --",
        formArea: "المدينة والمنطقة *",
        formAreaPlaceholder: "مثال: العليا، الرياض",
        formMessage: "ملاحظات خاصة أو طلبات (اختياري)",
        formSubmit: "تأكيد وإرسال طلب الحجز",
        formSubmitting: "جاري تأكيد الحجز...",
        
        optLunchDinner: "غداء / عشاء / Lunch/Dinner",
        optCorporate: "مناسبة شركات / Corporate Event",
        optBirthday: "حفلة عيد ميلاد / Birthday Party",
        optCatering: "VIP ضيافة خاصة / VIP Catering",
        optRiyadh: "الرياض / Riyadh",
        optJeddah: "جدة / Jeddah",
        optKhobar: "الخبر / Khobar",

        // Success Screen
        successTitle: "شكراً لاختيارك ستيك هاوس. تم استلام طلبك.",
        successDesc: "تم استلام طلبك بنجاح. ستصلك رسالة تأكيد إلكترونية فوراً.",
        successWABtn: "تأكيد سريع عبر واتساب",
        successMenuBtn: "تصفح القائمة أثناء الانتظار",

        // Errors & Rate limit
        errNameReq: "الاسم مطلوب. يرجى إدخال اسمك الكامل.",
        errPhoneFormat: "يرجى إدخال رقم هاتف صحيح. مثال: 05xxxxxxxx أو 5xxxxxxxx",
        errEmailFormat: "يرجى إدخال بريد إلكتروني صحيح.",
        errInterestReq: "يرجى اختيار نوع الاهتمام.",
        errDateReq: "يرجى اختيار التاريخ والوقت.",
        errCityReq: "يرجى اختيار الفرع المطلوب.",
        errAreaReq: "يرجى إدخال المدينة والمنطقة.",
        errRateLimit: "يرجى الانتظار 60 ثانية قبل تقديم طلب حجز آخر.",

        // Modal Specifics
        modalTitle: "حجز طاولة سريع",
        modalSubtitle: "يرجى تعبئة كافة التفاصيل المطلوبة وسنتواصل معك فوراً لتأكيد الحجز.",

        // Mobile Sticky Bar
        mbarCall: "اتصل الآن / Call",
        mbarBook: "احجز الآن / Book",

        // Footer & Contact Info
        fLinksTitle: "روابط سريعة",
        fContactTitle: "قنوات الاتصال",
        fHoursTitle: "ساعات العمل",
        ccPhone: "الهاتف الموحد",
        ccEmail: "البريد الإلكتروني",
        ccAddress: "المقر الرئيسي",
        ccAddressDetail: "طريق الأمير تركي الأول، المحمدية، الرياض، المملكة العربية السعودية",
        footerDesc: "سلسلة مطاعم شواء راقية تقدم أجود أنواع ستيك اللحم البقري الممتاز وبرجر الذواقة وقطع الواغيو الفاخرة. نلتزم بأعلى معايير الجودة والاستدامة تماشياً مع رؤية المملكة 2030.",
        footerRights: "جميع الحقوق محفوظة © 2026 ستيك هاوس. الرياض، المملكة العربية السعودية.",
        dayWeek: "السبت - الأربعاء",
        dayWeekend: "الخميس - الجمعة",
        daySalad: "بوفيه السلطات",
        navAdmin: "لوحة الإدارة",
        navAdminLink: "بوابة الإدارة",
        navPrivacy: "سياسة الخصوصية"
    },
    en: {
        metaTitle: "Steak House KSA | Premium Wagyu & Wood-fired Grills",
        logoTitle: "Steak House",
        logoSubtitle: "STEAK HOUSE",
        
        // Navigation Links
        navHome: "Home",
        navServices: "Services",
        navMenu: "Our Menu",
        navAbout: "About Us",
        navEvents: "Private Events",
        navLocations: "Locations",
        navGallery: "Gallery",
        navReserve: "Reservations",
        navBook: "Book Table",
        btnBookTable: "Book Your Table",
        
        // Hero Section
        heroBadge: "Premium Steakhouse Destination in Saudi Arabia",
        heroTitle: "Culinary Heritage Meets Modern Flame Grilling",
        heroSubtitle: "Indulge in our exquisite selection of prime grade Wagyu and USDA Prime beef cuts, charbroiled over oak wood fire by master grillers for an unforgettable flavor.",
        heroCTA1: "Book Your Table Now / احجز الآن",
        heroCTA2: "View Our Menu / القائمة",
        heroScroll: "Scroll Down",
        heroFormTitle: "Book Your Table",

        // Services Section
        servicesBadge: "Our Services",
        servicesTitle: "Elevating Your Steak Experience",
        servicesSubtitle: "We do not just serve steaks; we curate culinary sensory memories that satisfy every steak connoisseur.",
        s1Title: "Premium Wagyu & USDA Prime Cuts",
        s1Desc: "The finest select Wagyu and USDA Prime cuts, meticulously aged for rich flavor and tenderness.",
        s2Title: "Signature Wood-Fired Grilling",
        s2Desc: "Charbroiled over oak wood fire to lock in rich smoky flavors and succulence.",
        s3Title: "Private Corporate Dining",
        s3Desc: "Upscale private dining rooms equipped with high-tech presentation setups for corporate events.",
        s4Title: "Specialized Home Catering",
        s4Desc: "Bringing our signature live open-fire grilling station and premium service directly to your home gatherings.",
        s5Title: "Curated Mocktail Mixology Bar",
        s5Desc: "Artisanal mocktails and refreshing signature drinks crafted by professional mixologists.",

        // Private Events Section
        eventsBadge: "Catering & Private Events",
        eventsTitle: "Your Private Events with an Upscale Touch",
        eventsDesc: "We offer private dining rooms fully equipped with technology for corporate bookings and business lunches, as well as premium home catering services. We bring the live fire-grilling experience straight to your favorite venue.",
        eventsCTA: "Order Catering Now / طلب ضيافة",
        ef1: "Customized menus and curated tasting courses",
        ef2: "Soundproof rooms with screens and audio systems",
        ef3: "Chef-led live open-fire grilling show at your home",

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
        locationsTitle: "Our Branches in KSA",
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
        formInterest: "Preferred Interest *",
        formInterestSelect: "-- Select Interest --",
        formDateTime: "Preferred Date & Time *",
        formCity: "Restaurant of Interest *",
        formCitySelect: "-- Select Branch --",
        formArea: "City / Area *",
        formAreaPlaceholder: "e.g. Al Olaya, Riyadh",
        formMessage: "Special Requests / Notes (Optional)",
        formSubmit: "Confirm Booking Request",
        formSubmitting: "Confirming booking...",
        
        optLunchDinner: "Lunch / Dinner",
        optCorporate: "Corporate Event",
        optBirthday: "Birthday Party",
        optCatering: "VIP Catering Services",
        optRiyadh: "Riyadh Branch",
        optJeddah: "Jeddah Branch",
        optKhobar: "Khobar Branch",

        // Success Screen
        successTitle: "Thank you for choosing Steak House! We have received your request.",
        successDesc: "Your request has been successfully submitted. An automated HTML email confirmation will be sent shortly.",
        successWABtn: "Chat on WhatsApp now to confirm faster",
        successMenuBtn: "View Menu While Waiting",

        // Errors & Rate limit
        errNameReq: "Full name is required.",
        errPhoneFormat: "Invalid phone number. Must be a Saudi mobile number (e.g., 05xxxxxxxx or 5xxxxxxxx).",
        errEmailFormat: "Invalid email address format.",
        errInterestReq: "Please select an interest.",
        errDateReq: "Please pick a date and time.",
        errCityReq: "Please select a branch location.",
        errAreaReq: "City / Area is required.",
        errRateLimit: "Please wait 60 seconds before submitting another booking request.",

        // Modal Specifics
        modalTitle: "Quick Booking Request",
        modalSubtitle: "Complete the form below and our team will get in touch with you immediately.",

        // Mobile Sticky Bar
        mbarCall: "Call Now",
        mbarBook: "Book Now",

        // Footer & Contact Info
        fLinksTitle: "Quick Links",
        fContactTitle: "Contact Channels",
        fHoursTitle: "Opening Hours",
        ccPhone: "Unified Phone",
        ccEmail: "Email Address",
        ccAddress: "Headquarters",
        ccAddressDetail: "Prince Turki Al Awwal Rd, Al Mohammadiyah, Riyadh, KSA",
        footerDesc: "A sophisticated dining chain in KSA specializing in premium Wagyu and USDA Prime cuts, wood-fired grills, and curated mocktail mixology.",
        footerRights: "All Rights Reserved © 2026 Steak House. Riyadh, Saudi Arabia.",
        dayWeek: "Saturday - Wednesday",
        dayWeekend: "Thursday - Friday",
        daySalad: "Salad Bar & Lunch",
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
            `%c[WHATSAPP API] Message to +966 55 477 2166:\n"New Lead Received! Name: ${lead.name}, Phone: ${lead.phone}, Interest: ${lead.interest}, City: ${lead.city}, Date: ${timeStr}"`,
            'background: #25D366; color: white; padding: 6px; font-weight: bold; border-radius: 4px;'
        );
        
        console.log(
            `%c[SMTP EMAIL] To: ${lead.email}\nSubject: Table Reservation/Inquiry Confirmation - Steak House Saudi Arabia\nBody:\n<html>\n  <body style="font-family: Arial, sans-serif; color: #1A1A1B; background-color: #F9F7F2; padding: 30px;">\n    <div style="max-width: 600px; margin: 0 auto; background-color: #1A1A1B; color: #F9F7F2; border: 1px solid #D4AF37; border-radius: 6px; padding: 30px;">\n      <h2 style="color: #D4AF37; text-align: center; border-bottom: 1px solid rgba(212,175,55,0.3); padding-bottom: 15px;">STEAK HOUSE</h2>\n      <p>Dear <strong>${lead.name}</strong>,</p>\n      <p>Thank you for choosing Steak House. We have received your request details:</p>\n      <table style="width: 100%; border-collapse: collapse; margin: 20px 0; color: #F9F7F2;">\n        <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);"><td style="padding: 8px 0; font-weight: bold; color: #D4AF37;">Interest:</td><td style="padding: 8px 0;">${lead.interest}</td></tr>\n        <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);"><td style="padding: 8px 0; font-weight: bold; color: #D4AF37;">Preferred Time:</td><td style="padding: 8px 0;">${timeStr}</td></tr>\n        <tr style="border-bottom: 1px solid rgba(255,255,255,0.1);"><td style="padding: 8px 0; font-weight: bold; color: #D4AF37;">City/Branch:</td><td style="padding: 8px 0;">${lead.city}</td></tr>\n        <tr><td style="padding: 8px 0; font-weight: bold; color: #D4AF37;">Notes:</td><td style="padding: 8px 0;">${lead.message || '-'}</td></tr>\n      </table>\n      <p style="border-top: 1px solid rgba(212,175,55,0.3); padding-top: 15px; text-align: center; font-size: 0.9rem; color: rgba(255,255,255,0.7);">Our manager will contact you at <strong>${lead.phone}</strong> shortly to finalize details.</p>\n    </div>\n  </body>\n</html>`,
            'background: #D4AF37; color: #1A1A1B; padding: 6px; font-weight: bold; border-radius: 4px;'
        );

        // Webhook integration
        const webhookUrl = localStorage.getItem('website_webhook_url') || '';
        if (webhookUrl) {
            fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    event: 'new_lead',
                    lead: lead,
                    whatsapp_to: '+966554772166'
                })
            }).then(r => console.log("Webhook triggered successfully"))
              .catch(e => console.warn("Failed to trigger webhook:", e));
        }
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
        id: "branch-riyadh",
        nameAr: "فرع الرياض",
        nameEn: "Riyadh Branch",
        lat: 24.6983,
        lng: 46.6853,
        addressAr: "طريق الأمير تركي الأول، حي المحمدية، الرياض",
        addressEn: "Prince Turki Al Awwal Rd, Al Mohammadiyah, Riyadh",
        phone: "+966 55 477 2166",
        hoursAr: "01:00 مساءً - 12:00 منتصف الليل",
        hoursEn: "01:00 PM - 12:00 AM",
        directionsLink: "https://maps.google.com/?q=24.6983,46.6853"
    },
    {
        id: "branch-jeddah",
        nameAr: "فرع جدة",
        nameEn: "Jeddah Branch",
        lat: 21.5433,
        lng: 39.1728,
        addressAr: "طريق الكورنيش، حي الحمراء، جدة",
        addressEn: "Corniche Road, Al Hamra, Jeddah",
        phone: "+966 55 477 2166",
        hoursAr: "01:00 مساءً - 12:00 منتصف الليل",
        hoursEn: "01:00 PM - 12:00 AM",
        directionsLink: "https://maps.google.com/?q=21.5433,39.1728"
    },
    {
        id: "branch-khobar",
        nameAr: "فرع الخبر",
        nameEn: "Khobar Branch",
        lat: 26.2886,
        lng: 50.2078,
        addressAr: "طريق الأمير تركي، حي اليرموك، الخبر",
        addressEn: "Prince Turki Road, Al Yarmouk, Khobar",
        phone: "+966 55 477 2166",
        hoursAr: "01:00 مساءً - 12:00 منتصف الليل",
        hoursEn: "01:00 PM - 12:00 AM",
        directionsLink: "https://maps.google.com/?q=26.2886,50.2078"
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
        this.renderMobileAccordionMenu();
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
        const selectInterests = document.querySelectorAll('.interest-select');
        selectInterests.forEach(select => {
            const firstOpt = select.options[0];
            if (firstOpt) {
                firstOpt.text = translations[lang].formInterestSelect;
            }
        });

        const selectCities = document.querySelectorAll('.city-select');
        selectCities.forEach(select => {
            const firstOpt = select.options[0];
            if (firstOpt) {
                firstOpt.text = translations[lang].formCitySelect;
            }
        });

        // Re-render components with translated content
        this.renderMenuGrid(this.activeCategory || 'all');
        this.renderMobileAccordionMenu();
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
            card.className = `branch-selector-card ${branch.id === 'branch-riyadh' ? 'active' : ''}`;
            card.id = `select-${branch.id}`;

            const name = this.currentLang === 'ar' ? branch.nameAr : branch.nameEn;
            const address = this.currentLang === 'ar' ? branch.addressAr : branch.addressEn;
            const hours = this.currentLang === 'ar' ? branch.hoursAr : branch.hoursEn;
            const cityLabel = branch.id.replace('branch-', '').toUpperCase();

            card.innerHTML = `
                <div class="branch-card-header">
                    <span class="branch-name">${name}</span>
                    <span class="branch-badge">${cityLabel}</span>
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
        const triggers = document.querySelectorAll('.trigger-booking, .trigger-catering');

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

                // Prefill interest if it's a catering trigger
                if (trigger.classList.contains('trigger-catering') || trigger.id === 'catering-floating-widget') {
                    const interestSelect = modal.querySelector('.interest-select');
                    if (interestSelect) {
                        interestSelect.value = 'VIP Catering';
                    }
                }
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

        // Setup scroll visibility for floating catering widget
        const cateringWidget = document.getElementById('catering-floating-widget');
        const eventsSection = document.getElementById('private-events');
        if (cateringWidget && eventsSection) {
            window.addEventListener('scroll', () => {
                const rect = eventsSection.getBoundingClientRect();
                const offset = window.innerHeight * 0.4;
                if (rect.top <= window.innerHeight - offset && rect.bottom >= offset) {
                    cateringWidget.classList.add('show');
                } else {
                    cateringWidget.classList.remove('show');
                }
            });
        }
    }

    setupForms() {
        const heroForm = document.getElementById('hero-booking-form');
        const inlineForm = document.getElementById('inline-booking-form');
        const modalForm = document.getElementById('modal-booking-form');

        // Set default datetime to tomorrow
        const tomorrow = new Date();
        tomorrow.setHours(tomorrow.getHours() + 24);
        const tomorrowStr = tomorrow.toISOString().substring(0, 16);
        
        const heroDate = document.getElementById('hero-datetime');
        if (heroDate) heroDate.value = tomorrowStr;

        const inlineDate = document.getElementById('inline-datetime');
        if (inlineDate) inlineDate.value = tomorrowStr;

        if (heroForm) {
            heroForm.addEventListener('submit', (e) => this.handleFormSubmit(e, 'hero'));
            this.bindRealtimeValidation('hero');
        }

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
        const interestField = document.getElementById(`${prefix}-interest`);
        const dateField = document.getElementById(`${prefix}-datetime`);
        const cityField = document.getElementById(`${prefix}-city`);
        const areaField = document.getElementById(`${prefix}-area`);

        nameField.addEventListener('input', () => this.validateField(nameField, prefix, 'errNameReq', val => val.trim().length > 0));
        phoneField.addEventListener('input', () => this.validateField(phoneField, prefix, 'errPhoneFormat', val => /^(05\d{8}|5\d{8}|\+9665\d{8})$/.test(val.trim())));
        emailField.addEventListener('input', () => this.validateField(emailField, prefix, 'errEmailFormat', val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())));
        interestField.addEventListener('change', () => this.validateField(interestField, prefix, 'errInterestReq', val => val !== ''));
        dateField.addEventListener('change', () => this.validateField(dateField, prefix, 'errDateReq', val => val !== ''));
        cityField.addEventListener('change', () => this.validateField(cityField, prefix, 'errCityReq', val => val !== ''));
        if (areaField) {
            areaField.addEventListener('input', () => this.validateField(areaField, prefix, 'errAreaReq', val => val.trim().length > 0));
        }
    }

    validateField(field, prefix, errorKey, checkFn) {
        const errSpan = document.getElementById(`err-${prefix}-${field.id.split('-').pop()}`);
        if (!errSpan) return true;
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
        const interestField = document.getElementById(`${prefix}-interest`);
        const dateField = document.getElementById(`${prefix}-datetime`);
        const cityField = document.getElementById(`${prefix}-city`);
        const areaField = document.getElementById(`${prefix}-area`);
        const messageField = document.getElementById(`${prefix}-message`);

        const isNameValid = this.validateField(nameField, prefix, 'errNameReq', val => val.trim().length > 0);
        const isPhoneValid = this.validateField(phoneField, prefix, 'errPhoneFormat', val => /^(05\d{8}|5\d{8}|\+9665\d{8})$/.test(val.trim()));
        const isEmailValid = this.validateField(emailField, prefix, 'errEmailFormat', val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()));
        const isInterestValid = this.validateField(interestField, prefix, 'errInterestReq', val => val !== '');
        const isDateValid = this.validateField(dateField, prefix, 'errDateReq', val => val !== '');
        const isCityValid = this.validateField(cityField, prefix, 'errCityReq', val => val !== '');
        const isAreaValid = areaField ? this.validateField(areaField, prefix, 'errAreaReq', val => val.trim().length > 0) : true;

        if (!isNameValid || !isPhoneValid || !isEmailValid || !isInterestValid || !isDateValid || !isCityValid || !isAreaValid) {
            return;
        }

        // Show loading state
        submitBtn.disabled = true;
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.textContent = translations[this.currentLang].formSubmitting;
        rateErrorBox.style.display = 'none';

        // Prepare phone structure (enforce +966 with no leading 0)
        let rawPhone = phoneField.value.trim();
        if (rawPhone.startsWith('+966')) {
            rawPhone = rawPhone.substring(4);
        }
        if (rawPhone.startsWith('0')) {
            rawPhone = rawPhone.substring(1);
        }

        const leadData = {
            name: nameField.value.trim(),
            phone: `+966${rawPhone}`,
            email: emailField.value.trim(),
            interest: interestField.value,
            preferred_date: dateField.value,
            city: cityField.value,
            area: areaField ? areaField.value.trim() : '',
            message: messageField ? messageField.value.trim() : ''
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
                const message = encodeURIComponent(`Hello Steak House, I would like to confirm my reservation/inquiry. Name: ${leadData.name} - Interest: ${leadData.interest} - Branch: ${leadData.city} - Date: ${leadData.preferred_date}`);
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
        if (!form) return;
        const submitBtn = form.querySelector('button[type="submit"]');

        form.reset();
        form.style.display = 'block';
        if (successBox) successBox.style.display = 'none';
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = translations[this.currentLang].formSubmit;
        }

        // Clean errors
        const inputs = form.querySelectorAll('.form-control');
        inputs.forEach(input => input.classList.remove('invalid'));

        const errSpans = form.querySelectorAll('.field-error');
        errSpans.forEach(span => span.textContent = '');
        
        const rateError = form.querySelector('.rate-limit-error');
        if (rateError) rateError.style.display = 'none';
    }

    renderMobileAccordionMenu() {
        const container = document.getElementById('menu-accordion-container');
        if (!container) return;

        container.innerHTML = '';
        const categories = [
            { id: 'steaks', titleAr: 'قطع الستيك', titleEn: 'Steaks' },
            { id: 'burgers', titleAr: 'برجر الذواقة', titleEn: 'Gourmet Burgers' },
            { id: 'seafood', titleAr: 'المأكولات البحرية', titleEn: 'Seafood' },
            { id: 'sides', titleAr: 'الأطباق الجانبية', titleEn: 'Sides' }
        ];

        categories.forEach((cat, index) => {
            const accordionItem = document.createElement('div');
            accordionItem.className = `accordion-item ${index === 0 ? 'active' : ''}`;

            const title = this.currentLang === 'ar' ? cat.titleAr : cat.titleEn;
            const items = menuItems.filter(item => item.category === cat.id);

            let innerHtml = `
                <div class="accordion-header">
                    <span>${title}</span>
                    <i class="fa-solid fa-chevron-down"></i>
                </div>
                <div class="accordion-content">
                    <div class="accordion-inner-grid">
            `;

            items.forEach(item => {
                const itemTitle = this.currentLang === 'ar' ? item.titleAr : item.titleEn;
                const itemDesc = this.currentLang === 'ar' ? item.descAr : item.descEn;
                const itemTag = this.currentLang === 'ar' ? item.tagAr : item.tagEn;

                innerHtml += `
                    <div class="menu-item" style="display: flex; flex-direction: column;">
                        <div class="menu-img-wrapper" style="height: 180px;">
                            <img src="${item.img}" alt="${itemTitle}" loading="lazy">
                            <span class="menu-badge">${itemTag}</span>
                        </div>
                        <div class="menu-details">
                            <div class="menu-header-row">
                                <h3 class="menu-item-title" style="font-size: 1.1rem;">${itemTitle}</h3>
                                <span class="menu-item-price">${item.price}</span>
                            </div>
                            <p class="menu-item-desc" style="font-size: 0.85rem; margin-bottom: 10px;">${itemDesc}</p>
                        </div>
                    </div>
                `;
            });

            innerHtml += `
                    </div>
                </div>
            `;

            accordionItem.innerHTML = innerHtml;

            const header = accordionItem.querySelector('.accordion-header');
            header.addEventListener('click', () => {
                const isActive = accordionItem.classList.contains('active');
                document.querySelectorAll('.accordion-item').forEach(item => item.classList.remove('active'));
                if (!isActive) {
                    accordionItem.classList.add('active');
                }
            });

            container.appendChild(accordionItem);
        });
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
