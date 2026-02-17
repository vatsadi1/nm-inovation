// src/data/content.js

export const CONTACT_INFO = {
  phone: '+918709854462',
  whatsapp: '+918709854462',
  email: 'nmenergyinnovation@gmail.com',
  address: 'Bagaha,West Champaran, Bihar, India'
};

export const SERVICES = [
  {
    id: 1,
    title: 'Professional Website',
    icon: '🌐',
    description: 'आकर्षक और तेज़ वेबसाइट जो आपके बिज़नेस को ऑनलाइन लाए। Mobile-friendly और Google पर दिखे।',
    features: ['Mobile Responsive', 'Fast Loading', 'SEO Ready', 'Easy to Update'],
    price: '₹12,999 Onwards'
  },
  {
    id: 2,
    title: 'Mobile App Development',
    icon: '📱',
    description: 'Android ऐप जो आपके ग्राहक अपने फ़ोन में रख सकें। Orders, booking, और updates - सब कुछ आसान।',
    features: ['Android App', 'Push Notifications', 'Online Payments', 'Customer Login'],
    price: '₹24,999 Onwards'
  },
  {
    id: 3,
    title: 'Digital Marketing',
    icon: '📊',
    description: 'Google Ads और Facebook/Instagram पर अपना बिज़नेस promote करें। सही ग्राहक तक पहुंचें।',
    features: ['Google Ads', 'Social Media', 'Content Creation', 'Monthly Reports'],
    price: '₹8,999/month Onwards'
  },
  {
    id: 4,
    title: 'WhatsApp Automation',
    icon: '💬',
    description: 'WhatsApp पर automatic reply, customer को message भेजें, और leads collect करें - 24/7 बिना staff के।',
    features: ['Auto Reply', 'Broadcast Messages', 'Lead Capture', 'Customer Database'],
    price: '₹4,999/month Onwards'
  }
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: 'बात करें',
    description: 'WhatsApp या call पर अपनी ज़रूरत बताएं। हम समझेंगे कि आपके बिज़नेस को क्या चाहिए।',
    icon: '📞'
  },
  {
    step: 2,
    title: 'डिज़ाइन देखें',
    description: 'हम आपके लिए website/app का design बनाएंगे। आपको पसंद आए तो आगे बढ़ते हैं।',
    icon: '🎨'
  },
  {
    step: 3,
    title: 'लॉन्च करें',
    description: '7-15 दिन में आपकी website/app तैयार। Testing के बाद live कर देते हैं।',
    icon: '🚀'
  },
  {
    step: 4,
    title: 'सपोर्ट पाएं',
    description: 'Launch के बाद भी हम साथ हैं। Updates, changes, या problems - सब handle करते हैं।',
    icon: '🛠️'
  }
];

export const PRICING_PLANS = [
  {
    id: 1,
    name: 'Starter',
    price: '₹12,999',
    period: 'one-time',
    popular: false,
    features: [
      '5-Page Professional Website',
      'Mobile Responsive Design',
      'Basic SEO Setup',
      'Contact Form',
      'WhatsApp Integration',
      '3 Months Free Support',
      'Free Domain (1 year)',
      'Free Hosting (1 year)'
    ],
    ideal: 'Small shops, coaching centers'
  },
  {
    id: 2,
    name: 'Professional',
    price: '₹24,999',
    period: 'one-time',
    popular: true,
    features: [
      'Unlimited Pages Website',
      'Android Mobile App',
      'Advanced SEO',
      'Online Payment Gateway',
      'WhatsApp Auto-Reply Setup',
      'Customer Dashboard',
      '6 Months Free Support',
      'Free Domain & Hosting (1 year)',
      'Social Media Integration'
    ],
    ideal: 'Restaurants, clinics, schools'
  },
  {
    id: 3,
    name: 'Enterprise',
    price: '₹49,999',
    period: 'one-time',
    popular: false,
    features: [
      'Everything in Professional',
      'Custom Features & Design',
      'WhatsApp Business API',
      'Digital Marketing (3 months)',
      'Inventory Management',
      'Multi-language Support',
      'Admin Panel',
      '1 Year Free Support',
      'Priority Support',
      'Free Updates'
    ],
    ideal: 'Growing businesses, multiple locations'
  }
];

export const INDUSTRIES = [
  {
    id: 1,
    name: 'Retail Shops',
    icon: '🏪',
    description: 'कपड़े, इलेक्ट्रॉनिक्स, किराना - किसी भी दुकान के लिए website और app। Online orders शुरू करें।',
    examples: 'Clothing Store, Electronics Shop, Grocery Store'
  },
  {
    id: 2,
    name: 'Schools & Coaching',
    icon: '📚',
    description: 'Admission, fees, results, notices - सब online। Parents को app में notifications भेजें।',
    examples: 'Schools, Coaching Classes, Tutorial Centers'
  },
  {
    id: 3,
    name: 'Restaurants & Cafes',
    icon: '🍽️',
    description: 'Digital menu, online ordering, table booking। WhatsApp से direct orders लें।',
    examples: 'Restaurants, Cafes, Cloud Kitchens, Sweet Shops'
  },
  {
    id: 4,
    name: 'Clinics & Healthcare',
    icon: '🏥',
    description: 'Online appointment booking, patient records, reminder messages। Doctors के लिए modern solution।',
    examples: 'Clinics, Diagnostic Centers, Dental Clinics'
  },
  {
    id: 5,
    name: 'Service Providers',
    icon: '🔧',
    description: 'Plumber, electrician, salon, gym - किसी भी service business के लिए website और booking system।',
    examples: 'Salons, Gyms, Repair Services, Home Services'
  },
  {
    id: 6,
    name: 'Professional Services',
    icon: '💼',
    description: 'CA, lawyers, consultants के लिए professional website। Credibility बढ़ाएं।',
    examples: 'CA Firms, Legal Services, Consultants, Real Estate'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Gaurav Mishra',
    business: 'GRM Bharat Infra Pvt. Ltd., Bettiah',
    image: '👨‍💼',
    rating: 5,
    text: 'NM Innovation ने हमारे Solar EPC बिज़नेस के लिए एक प्रोफेशनल और भरोसेमंद वेबसाइट तैयार की। उनका काम और सपोर्ट काबिल-ए-तारीफ है।'
  },
  {
    id: 2,
    name: 'प्रिया शर्मा',
    business: 'Sharma Coaching Academy, Gaya',
    image: '👩‍🏫',
    rating: 5,
    text: 'Students को admission, fees, results - सब कुछ app में मिलता है। Parents बहुत खुश हैं। NM Innovation ने बहुत अच्छा काम किया।'
  },
  {
    id: 3,
    name: 'अमित वर्मा',
    business: 'Taste of Bihar Restaurant, Muzaffarpur',
    image: '👨‍🍳',
    rating: 5,
    text: 'Online ordering से sales 40% बढ़ गई। WhatsApp से direct order आते हैं। Website professional लगती है, customers को भरोसा आता है।'
  },
  {
    id: 4,
    name: 'डॉ. संजय सिंह',
    business: 'Singh Dental Clinic, Bhagalpur',
    image: '👨‍⚕️',
    rating: 5,
    text: 'Patients अब online appointment book करते हैं। Reminder messages से missed appointments कम हुए। Very professional service from NM Innovation team।'
  }
];

export const FAQS = [
  {
    question: 'Website बनने में कितना समय लगता है?',
    answer: 'Basic website 7-10 दिन में ready हो जाती है। App development में 15-20 दिन लगते हैं। यह depend करता है कि आपको कितने features चाहिए।'
  },
  {
    question: 'क्या मैं खुद website में changes कर सकता हूं?',
    answer: 'हां बिल्कुल! हम आपको एक simple admin panel देंगे जहाँ से आप photos, content, products आदि बदल सकते हैं। Training भी देंगे।'
  },
  {
    question: 'Domain और hosting का क्या खर्चा है?',
    answer: 'पहले साल का domain और hosting हमारी तरफ़ से free है। दूसरे साल से लगभग ₹3,000-5,000 yearly खर्चा होगा।'
  },
  {
    question: 'WhatsApp automation कैसे काम करता है?',
    answer: 'जब कोई customer WhatsApp पर message करता है, automatic reply जाता है। आप schedule करके messages भेज सकते हैं। सभी leads एक dashboard में collect होते हैं।'
  },
  {
    question: 'Payment कैसे करनी होगी?',
    answer: '50% advance में और 50% project complete होने पर। हम UPI, bank transfer, card - सब accept करते हैं।'
  },
  {
    question: 'Support कितने दिन का मिलता है?',
    answer: 'Starter plan में 3 महीने, Professional में 6 महीने, और Enterprise में 1 साल का free support मिलता है। उसके बाद minimal charges पर continue कर सकते हैं।'
  }
];

export const TRUST_INDICATORS = [
  { icon: '✅', text: '5+ Happy Businesses' },
  { icon: '⚡', text: 'Instant Delivery' },
  { icon: '💰', text: 'Affordable Pricing' },
  { icon: '🔒', text: 'Secure & Reliable' },
  { icon: '📱', text: '24/7 WhatsApp Support' },
  { icon: '🏆', text: '100% Satisfaction' }
];

export const WHATSAPP_AUTOMATION_EXAMPLES = [
  {
    business: 'Retail Shop',
    scenario: 'Customer asks: "क्या यह product available है?"',
    automation: 'Auto-reply: "हाँ! Product available है। Price और details के लिए यहाँ click करें: [link]। Order करने के लिए reply करें।"'
  },
  {
    business: 'Coaching Center',
    scenario: 'Parent asks: "Admission कब शुरू होगा?"',
    automation: 'Auto-reply: "Admission 1st June से शुरू। Fees: ₹5000/month। Free demo class के लिए अपना नाम और class भेजें।"'
  },
  {
    business: 'Restaurant',
    scenario: 'Customer: "Menu भेजो"',
    automation: 'Auto-reply: "हमारा menu यहाँ देखें: [link]। Order करने के लिए item name और quantity भेजें। Delivery: 30-45 min।"'
  },
  {
    business: 'Clinic',
    scenario: 'Patient: "Appointment chahiye"',
    automation: 'Auto-reply: "Appointment available। कृपया अपना नाम और preferred date/time भेजें। Consultation fee: ₹500। Address: [clinic address]"'
  }
];
