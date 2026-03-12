// ============================================================
// i18n.js – Multilingual support (FR / EN / AR) for Buvette ESTSB
// ============================================================

const TRANSLATIONS = {
    fr: {
        welcome_title:      "Bienvenue,",
        welcome_sub:        "Découvrez facilement ce dont vous avez besoin",
        search_placeholder: "Chercher un produit...",
        current_order:      "Commande actuelle",
        subtotal:           "Sous-total",
        discount:           "Réduction",
        tax:                "Taxe (10%)",
        total:              "Total",
        continue_payment:   "Continuer le paiement",
        empty_cart:         "Votre panier est vide",
        popular:            "Populaire",
        recent:             "Récent",
        all:                "Tout",
        messages_title:     "Messages",
        create_new:         "+ Créer",
        search_message:     "Rechercher...",
        active:             "Actif",
        pinned:             "Message épinglé",
        all_messages:       "Tous les messages",
        active_now:         "Actif maintenant",
        type_message:       "Votre message...",
        orders_title:       "Commandes en cours",
        orders_sub:         "Suivez vos commandes en préparation",
        history_title:      "Historique",
        history_sub:        "Toutes vos commandes passées",
        feedback_title:     "Avis & Retours",
        feedback_sub:       "Partagez votre expérience",
        feedback_placeholder:"Laissez un commentaire...",
        send_feedback:      "Envoyer l'avis",
        feedback_empty:     "Aucun avis pour le moment",
        pay_methods:        "Méthodes de paiement",
        logout:             "Déconnexion",
        cancel:             "Annuler",
        view_ticket:        "Voir le ticket",
        order_status_pending: "En cours",
        order_status_completed: "Livré",
        order_status_cancelled: "Annulé",
        no_orders:          "Aucune commande pour l'instant",
        customization_title:"Personnalisation",
        customization_sub:  "Langue et préférences",
        select_language:    "Choisir la langue",
        payment_title:      "Paiement",
        payment_sub:        "Gérez vos méthodes de paiement",
    },
    en: {
        welcome_title:      "Welcome,",
        welcome_sub:        "Discover what you need easily",
        search_placeholder: "Search product...",
        current_order:      "Current Order",
        subtotal:           "Subtotal",
        discount:           "Discount",
        tax:                "Tax (10%)",
        total:              "Total",
        continue_payment:   "Continue to Payment",
        empty_cart:         "Your cart is empty",
        popular:            "Popular",
        recent:             "Recent",
        all:                "All",
        messages_title:     "Messages",
        create_new:         "+ Create",
        search_message:     "Search...",
        active:             "Active",
        pinned:             "Pinned message",
        all_messages:       "All Messages",
        active_now:         "Active Now",
        type_message:       "Your message...",
        orders_title:       "Ongoing Orders",
        orders_sub:         "Track your current orders",
        history_title:      "Order History",
        history_sub:        "All your past orders",
        feedback_title:     "Feedback & Reviews",
        feedback_sub:       "Share your experience",
        feedback_placeholder:"Leave a comment...",
        send_feedback:      "Submit Review",
        feedback_empty:     "No reviews yet",
        pay_methods:        "Payment Methods",
        logout:             "Logout",
        cancel:             "Cancel",
        view_ticket:        "View receipt",
        order_status_pending: "Processing",
        order_status_completed: "Delivered",
        order_status_cancelled: "Cancelled",
        no_orders:          "No orders yet",
        customization_title:"Customization",
        customization_sub:  "Language & preferences",
        select_language:    "Select Language",
        payment_title:      "Payment",
        payment_sub:        "Manage your payment methods",
    },
    ar: {
        welcome_title:      "مرحباً،",
        welcome_sub:        "اكتشف ما تحتاجه بسهولة",
        search_placeholder: "ابحث عن منتج...",
        current_order:      "الطلب الحالي",
        subtotal:           "المجموع الجزئي",
        discount:           "خصم",
        tax:                "ضريبة (10%)",
        total:              "المجموع الكلي",
        continue_payment:   "المتابعة إلى الدفع",
        empty_cart:         "سلة التسوق فارغة",
        popular:            "شائع",
        recent:             "حديث",
        all:                "الكل",
        messages_title:     "الرسائل",
        create_new:         "+ إنشاء",
        search_message:     "بحث...",
        active:             "نشط",
        pinned:             "رسالة مثبتة",
        all_messages:       "جميع الرسائل",
        active_now:         "نشط الآن",
        type_message:       "رسالتك...",
        orders_title:       "الطلبات الجارية",
        orders_sub:         "تتبع طلباتك الحالية",
        history_title:      "سجل الطلبات",
        history_sub:        "جميع طلباتك السابقة",
        feedback_title:     "آراء وملاحظات",
        feedback_sub:       "شارك تجربتك",
        feedback_placeholder:"اترك تعليقاً...",
        send_feedback:      "إرسال التقييم",
        feedback_empty:     "لا توجد تقييمات بعد",
        pay_methods:        "طرق الدفع",
        logout:             "تسجيل الخروج",
        cancel:             "إلغاء",
        view_ticket:        "رؤية الوصل",
        order_status_pending: "جاري التحضير",
        order_status_completed: "تم التسليم",
        order_status_cancelled: "ملغى",
        no_orders:          "لا توجد طلبات بعد",
        customization_title:"التخصيص",
        customization_sub:  "اللغة والتفضيلات",
        select_language:    "اختر اللغة",
        payment_title:      "الدفع",
        payment_sub:        "إدارة طرق الدفع",
    }
};

let currentLang = localStorage.getItem('buvette_lang') || 'fr';

function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
           (TRANSLATIONS['fr'][key]) || key;
}

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    localStorage.setItem('buvette_lang', lang);

    // RTL for Arabic
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);

    // Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const val = t(key);
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = val;
        } else {
            el.textContent = val;
        }
    });

    // Highlight active lang button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

// Apply saved language on page load
document.addEventListener('DOMContentLoaded', () => setLanguage(currentLang));
