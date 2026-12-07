import { useState, useEffect, useRef, ChangeEvent, FormEvent } from "react";
import { 
  Sprout, 
  CloudSun, 
  ShoppingBag, 
  Bot, 
  ShieldCheck, 
  Cpu, 
  LayoutDashboard, 
  Globe, 
  ArrowRight, 
  Upload, 
  Phone, 
  AlertTriangle, 
  Send, 
  RefreshCw, 
  Layers, 
  Plus, 
  Search, 
  MapPin, 
  Feather, 
  HelpCircle, 
  Droplets, 
  Thermometer, 
  Waves,
  Sparkles,
  Calculator,
  User as UserIcon,
  Info,
  Camera,
  CheckCircle,
  ExternalLink,
  MessagesSquare,
  Calendar,
  Clock,
  TrendingUp,
  Sun,
  Moon,
  LogOut
} from "lucide-react";

import { Language, WeatherData, CropSuggestion, DiseaseAnalysis, Product, IoTData, User, DirectOffer } from "./types";
import { translations } from "./translations";

// Import custom interactive modules
import Login from "./components/Login";
import LogoutPage from "./components/LogoutPage";
import CustomerSupport from "./components/CustomerSupport";
import MarketplacePricing from "./components/MarketplacePricing";

// Initial mock products for the Marketplace
const INITIAL_PRODUCTS: Product[] = [
  {
    id: "p1",
    title: "Organic Basmati Paddy (Type 1121)",
    category: "crops",
    price: 3850,
    unit: "Quintal",
    sellerName: "Sardar Gurbax Singh",
    sellerPhone: "+91 98765 43210",
    location: "Ludhiana, Punjab",
    description: "100% pesticide-free high moisture basmati harvested in early October. Ready for direct bulk logistics.",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400",
    createdAt: "2026-05-20"
  },
  {
    id: "p2",
    title: "Organic Groundnut Sowing Seeds (GG-20)",
    category: "seeds",
    price: 180,
    unit: "kg",
    sellerName: "Mansukhbhai Patel",
    sellerPhone: "+91 94261 88902",
    location: "Anand, Gujarat",
    description: "High germination rate (92%+). Fully graded and pre-treated with Trichoderma bio-fungicide.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400",
    createdAt: "2026-05-21"
  },
  {
    id: "p3",
    title: "Water-soluble NPK 19:19:19 Premium Fertilizer",
    category: "fertilizer",
    price: 1250,
    unit: "50kg Bag",
    sellerName: "Bharat Bio-Growth Corp",
    sellerPhone: "+91 70144 33110",
    location: "Nashik, Maharashtra",
    description: "Increases secondary roots and rapid leaf expansion. Ideal for drip fertigation setups.",
    image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=400",
    createdAt: "2026-05-22"
  },
  {
    id: "p4",
    title: "Subsidized Mini Power Tiller (7HP Multi-blade)",
    category: "machinery",
    price: 54000,
    unit: "Unit",
    sellerName: "Anil Shinde (Agritech Equipment Agency)",
    sellerPhone: "+91 88901 22340",
    location: "Satara, Maharashtra",
    description: "Lightweight diesel engine machine. Includes weeders and rotary attachments. Double clutch safety lever.",
    image: "https://images.unsplash.com/photo-1595111028557-d1be20de3552?auto=format&fit=crop&q=80&w=400",
    createdAt: "2026-05-18"
  }
];

// Interactive base64 samples to trigger zero-setup AI crop disease scans if the user hasn't uploaded a photo
const LEAF_SAMPLES = {
  tomato_early_blight: {
    name: "Tomato Spotty Blight Specimen",
    cropType: "tomato",
    // Small valid base64 PNG pattern of a leaf
    base64: "data:image/png;base64,iVBORw50KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAAS0lEQVR42u3PMQEAAAgEIDv61zCDCcg6mIEllpSVldTS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0s8GvB8vW7fKqgQAAAAASUVORK5CYII="
  },
  corn_rust: {
    name: "Maize Rust Fungus Specimen",
    cropType: "corn",
    base64: "data:image/png;base64,iVBORw50KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAAS0lEQVR42u3PMQEAAAgEIDv61zCDCcg6mIEllpSVldTS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0s8GvB8vW7fKqgQAAAAASUVORK5CYII="
  },
  healthy_leaf: {
    name: "Pristine Foliage Specimen",
    cropType: "healthy",
    base64: "data:image/png;base64,iVBORw50KGgoAAAANSUhEUgAAADIAAAAyCAYAAAAeP4ixAAAAS0lEQVR42u3PMQEAAAgEIDv61zCDCcg6mIEllpSVldTS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0s8GvB8vW7fKqgQAAAAASUVORK5CYII="
  }
};

// Dynamic data configurations for estimated harvest timeline visualization
const HARVEST_CROPS_DATA = [
  {
    id: "wheat",
    nameEn: "Wheat",
    nameHi: "गेहूं",
    nameGu: "ઘઉં",
    durationDays: 125,
    defaultElapsed: 95,
    stages: [
      { nameEn: "Germination", nameHi: "अंकुरण", nameGu: "અંકુરણ", maxDay: 20 },
      { nameEn: "Tillering", nameHi: "कल्ला निकलना", nameGu: "કલ્લા નીકળવા", maxDay: 45 },
      { nameEn: "Jointing", nameHi: "गांठ बनना", nameGu: "ગાંઠ બનવી", maxDay: 70 },
      { nameEn: "Flowering", nameHi: "फूल आना", nameGu: "ફૂલ આવવા", maxDay: 90 },
      { nameEn: "Grain Filling", nameHi: "दाना भरना", nameGu: "દાણા ભરાવા", maxDay: 110 },
      { nameEn: "Harvest Ready", nameHi: "कटाई योग्य", nameGu: "લણણી તૈયાર", maxDay: 125 }
    ],
    advisories: [
      {
        minDay: 0,
        maxDay: 20,
        en: "Maintain light sprinkler irrigation, ensuring the topsoil stays damp but not waterlogged.",
        hi: "हल्की सिंचाई बनाए रखें, सुनिश्चित करें कि ऊपरी मिट्टी नम रहे लेकिन जलभराव न हो।",
        gu: "હળવું છંટકાવ પિયત આપો, ખાતરી કરો કે જમીનની સપાટી ભેજવાળી રહે પણ પાણી ભરાય નહીં."
      },
      {
        minDay: 21,
        maxDay: 45,
        en: "Stage transition: Sowing tillers form. Apply primary nitrogenous fertilizer (NPK 4:1:1 mixture) now.",
        hi: "कल्ला अवस्था: प्राथमिक नाइट्रोजन युक्त उर्वरक (NPK 4:1:1 मिश्रण) का इस समय उपयोग करें।",
        gu: "કલ્લા અવસ્થા: પ્રાથમિક નાઇટ્રોજન યુક્ત ખાતર (NPK 4:1:1 મિશ્રણ) નો આ સમયે ઉપયોગ કરો."
      },
      {
        minDay: 46,
        maxDay: 70,
        en: "Jointing phase. Crop root depth rises. Irrigate deeply to support strong stalk support.",
        hi: "गांठ बनने की अवस्था। पौधों की जड़ें गहरी होती हैं। मजबूत डंठल के लिए गहराई तक सिंचाई करें।",
        gu: "ગાંઠ બેસવાની અવસ્થા. મૂળ ઊંડા ઉતરે છે. મજબૂત કણસલા માટે સારી પિયત આપો."
      },
      {
        minDay: 71,
        maxDay: 90,
        en: "Flowering initiated. Avoid overhead sprinklers if strong wind blows to prevent spikelet fall.",
        hi: "फूल आने की शुरुआत। तेज हवा चलने पर ऊपरी छिड़काव से बचें ताकि बाली गिरने का खतरा टल सके।",
        gu: "ફૂલ બેસવાની શરૂઆત. તેજ પવન હોય તો ફુવારા પિયત ટાળો જેથી ફૂલો ખરી ન જાય."
      },
      {
        minDay: 91,
        maxDay: 110,
        en: "Grain filling stage. Potassic fertilizer and stable moisture are key. Prevent soil dryout.",
        hi: "दाना भरने की अवस्था। पोटाश युक्त उर्वरक और स्थिर नमी बेहद महत्वपूर्ण हैं। मिट्टी को सूखने न दें।",
        gu: "દાણા ભરાવાની અવસ્થા. પોટાશ યુક્ત ખાતર અને નિયમિત ભેજ મહત્વના છે. જમીનને સૂકાવા ન દો."
      },
      {
        minDay: 111,
        maxDay: 125,
        en: "Grains are yellowed and hard. Stop all watering. Allow stalks to dry under raw sunlight.",
        hi: "दाने पीले और कड़े हो गए हैं। पानी देना पूरी तरह बंद करें। धूप में डंठल को सूखने दें।",
        gu: "દાણા પીળા અને કડક થઈ ગયા છે. પિયત બંધ કરો. સૂર્યપ્રકાશમાં છોડને સૂકાવા દો."
      }
    ],
    statusColor: "emerald"
  },
  {
    id: "cotton",
    nameEn: "Cotton",
    nameHi: "कपास",
    nameGu: "કપાસ",
    durationDays: 180,
    defaultElapsed: 140,
    stages: [
      { nameEn: "Seedling", nameHi: "अंकुर अवस्था", nameGu: "રોપા અવસ્થા", maxDay: 30 },
      { nameEn: "Squaring", nameHi: "डोडी निकलना", nameGu: "ચોરસ બેસવું", maxDay: 55 },
      { nameEn: "Flowering", nameHi: "फूल आना", nameGu: "ફૂલ બેસવા", maxDay: 85 },
      { nameEn: "Boll Growth", nameHi: "घंटी का विकास", nameGu: "ઝીંડવા વિકાસ", maxDay: 135 },
      { nameEn: "Boll Opening", nameHi: "डोडा फूटना", nameGu: "ઝીંડવા ફાટવા", maxDay: 165 },
      { nameEn: "Defoliation", nameHi: "कटाई चयन", nameGu: "લણણી પૂર્વે", maxDay: 180 }
    ],
    advisories: [
      {
        minDay: 0,
        maxDay: 30,
        en: "Keep field free of weed invaders. Hand hoeing supports early root development.",
        hi: "खेत को खरपतवार से मुक्त रखें। हाथ से की गई निराई-गुड़ाई प्रारंभिक जड़ों के विकास में सहायक है।",
        gu: "ખેતર નીંદણ મુક્ત રાખો. હાથથી કરેલ ગોડ શરૂઆતના મૂળ વિકાસમાં ફાયદાકારક છે."
      },
      {
        minDay: 31,
        maxDay: 55,
        en: "First floral buds (squares) forming. Apply phosphorus-rich micro-nutrients.",
        hi: "पहली कलियां (डोडी) बन रही हैं। फास्फोरस से भरपूर सूक्ष्म पोषक तत्वों का छिड़काव करें।",
        gu: "પ્રથમ કળીઓ બેસવાની શરૂઆત. ફોસ્ફરસ યુક્ત સૂક્ષ્મ પોષકતત્વોનો છંટકાવ કરો."
      },
      {
        minDay: 56,
        maxDay: 85,
        en: "Peak flowering. Moisture stress during this phase causes flower shed. Irrigate regularly.",
        hi: "मुख्य फूल अवस्था। इस समय नमी की कमी से फूल गिर सकते हैं। नियमित रूप से सिंचाई करें।",
        gu: "ફૂલ ખીલવાનો સમય. આ ગાળે પાણીની ખેંચથી ફૂલ ખરી જાય છે. નિયમિત પિયત આપો."
      },
      {
        minDay: 86,
        maxDay: 135,
        en: "Boll development. Watch out for Bollworm attacks. Spray bio-pesticides or neem extract.",
        hi: "गूलर/डोडे का विकास। सुंडी के हमलों पर नजर रखें। जैविक कीटनाशकों या नीम के अर्क का छिड़काव करें।",
        gu: "ઝીંડવા વિકાસ અવસ્થા. ઈયળોના ઉપદ્રવ પર નજર રાખો. જૈવિક કીટનાશક અથવા લીમડાના અર્કનો છંટકાવ કરો."
      },
      {
        minDay: 136,
        maxDay: 165,
        en: "Bolls are splitting open to reveal pure fiber. Stop irrigation completely to keep fiber clean.",
        hi: "डोडे फूटकर रुई दिख रही है। रुई को साफ रखने के लिए सिंचाई पूरी तरह रोक दें।",
        gu: "ઝીંડવા ફાટીને રૂ બહાર આવી ગયું છે. રૂ સુકા અને સાફ રહે તે માટે પિયત બંધ કરો."
      },
      {
        minDay: 166,
        maxDay: 180,
        en: "Optimal harvest period. Harvest selected open bolls during warm morning hours after dew dries.",
        hi: "कटाई का उत्तम समय। ओस सूखने के बाद सुबह के गर्म घंटों में ही फूटे हुए डोडों से रुई चुनें।",
        gu: "લણણીનો ઉત્તમ સમય. સવારે ઝાકળ સુકાઈ ગયા પછી ખુલ્લા ઝીંડવામાંથી રૂ ચૂંટો."
      }
    ],
    statusColor: "emerald"
  },
  {
    id: "paddy",
    nameEn: "Rice / Paddy",
    nameHi: "धान",
    nameGu: "ડાંગર",
    durationDays: 135,
    defaultElapsed: 85,
    stages: [
      { nameEn: "Nursery", nameHi: "पौधशाला अवस्था", nameGu: "ધરૂવાડિયું", maxDay: 20 },
      { nameEn: "Transplanting", nameHi: "रोपाई", nameGu: "રોપણી", maxDay: 40 },
      { nameEn: "Tillering", nameHi: "कल्ला फूटना", nameGu: "કૂંપળો ફૂટવી", maxDay: 70 },
      { nameEn: "Panicle Stage", nameHi: "बाली पुष्ट होना", nameGu: "કણસલા બેસવા", maxDay: 95 },
      { nameEn: "Flowering", nameHi: "फूल आना", nameGu: "ફૂલ બેસવા", maxDay: 115 },
      { nameEn: "Maturation", nameHi: "परिपक्वता", nameGu: "દાણા પાકવા", maxDay: 135 }
    ],
    advisories: [
      {
        minDay: 0,
        maxDay: 20,
        en: "Keep nursery bed rich in light organics. Raise healthy seedlings for high tillering index.",
        hi: "नर्सरी बेड में हल्का जैविक खाद डालें। अच्छे कल्ले फूटने के लिए स्वस्थ पौधे तैयार करें।",
        gu: "ધરૂવાડિયામાં હળવું સેન્દ્રિય ખાતર વાપરો. વધુ કૂંપળો માટે તંદુરસ્ત રોપાઓ તૈયાર કરો."
      },
      {
        minDay: 21,
        maxDay: 40,
        en: "Transplanting roots deeply. Maintain 2-3 cm standing water cover in clay soil fields.",
        hi: "रोपाई गहराई से करें। दोमट मिट्टी वाले खेतों में 2-3 सेमी हमेशा पानी भरा रखें।",
        gu: "રોપણી ઊંડાણપૂર્વક કરો. ચીકણી જમીનના ખેતરમાં ૨-૩ સેમી પાણી ભરેલું રાખો."
      },
      {
        minDay: 41,
        maxDay: 70,
        en: "Active tillering. Weed out invaders. Hand weeding or mechanical cono-weeder recommended.",
        hi: "सक्रिय कल्ला फुटान। खरपतवार हटाएँ। हाथ से निराई या कोनो-वीडर का उपयोग करें।",
        gu: "કૂંપળો સક્રિય રીતે ફૂટે છે. નીંદણ દૂર કરો. કોનો-વીડરનો ઉપયોગ ભલામણ પાત્ર છે."
      },
      {
        minDay: 71,
        maxDay: 95,
        en: "Panicle Initiation stage. Apply secondary nitrogen and potash split doses to maximize grains.",
        hi: "बाली बनने की शुरुआत। दानों की संख्या बढ़ाने के लिए नाइट्रोजन और पोटाश की दूसरी पूरक खुराक दें।",
        gu: "કણસલા લંબાવવાની અવસ્થા. દાણા વધારવા નાઇટ્રોજન અને પોટાશનો બીજો ડોઝ આપો."
      },
      {
        minDay: 96,
        maxDay: 115,
        en: "Soft milk stage transition. Avoid sudden water drainage. Water scarcity lowers grain weights.",
        hi: "दूधिया अवस्था का संक्रमण। अचानक जल निकासी से बचें। पानी की कमी से दानों का वजन घट सकता है।",
        gu: "દૂધિયા દાણાની અવસ્થા. પાણી કાઢી ન નાખવું. પાણીની અછત દાણાના વજનમાં ઘટાડો કરે છે."
      },
      {
        minDay: 116,
        maxDay: 135,
        en: "Grains harden. Drain standing water completely 12 days before cut to speed field drying.",
        hi: "दाने कड़े हो जाते हैं। कटाई से 12 दिन पहले खेत से बचा पानी निकाल दें ताकि फसल अच्छे से सूखे।",
        gu: "દાણા કડક થાય છે. લણણીના ૧૨ દિવસ પૂર્વે ખેતરમાં ભરાયેલું પાણી સંપૂર્ણ કાઢી નાખો."
      }
    ],
    statusColor: "sky"
  },
  {
    id: "sugarcane",
    nameEn: "Sugarcane",
    nameHi: "गन्ना",
    nameGu: "શેરડી",
    durationDays: 330,
    defaultElapsed: 180,
    stages: [
      { nameEn: "Germination", nameHi: "अंकुरण", nameGu: "અંકુરણ", maxDay: 45 },
      { nameEn: "Tillering", nameHi: "शाखा फूटना", nameGu: "કૂંપળો નીકળવી", maxDay: 110 },
      { nameEn: "Grand Growth", nameHi: "मुख्य बढ़वार", nameGu: "મુખ્ય વૃદ્ધિ", maxDay: 260 },
      { nameEn: "Sugar Build", nameHi: "मिठास संचय", nameGu: "ખાંડ નિર્માણ", maxDay: 300 },
      { nameEn: "Maturity", nameHi: "परिपक्वता", nameGu: "પરિપક્વતા", maxDay: 330 }
    ],
    advisories: [
      {
        minDay: 0,
        maxDay: 45,
        en: "Plant sugarcane flat setts in clean soil beds. Ensure high mulch cover against early heat.",
        hi: "साफ मिट्टी में गन्ने के टुकड़े (सेट्स) रोपें। तेज धूप से बचाने के लिए मल्चिंग का उपयोग करें।",
        gu: "ખુલ્લી જમીનમાં શેરડીના કટકાઓનું વાવેતર કરો. જમીન પર સડેલા પાંદડા રાખવાથી ગરમીથી બચાવ થશે."
      },
      {
        minDay: 46,
        maxDay: 110,
        en: "Tillering phase. Apply well-composted organic cattle manure or nitrogenous compost.",
        hi: "शाखा फूटने की अवस्था। अच्छी तरह सड़े हुए गोबर की खाद या nitrogen युक्त खाद डालें।",
        gu: "તત્કાલ કૂંપળો નીકળવાની અવસ્થા. કહોવાયેલું છાણિયું ખાતર અથવા નાઇટ્રોજન ખાતર આપો."
      },
      {
        minDay: 111,
        maxDay: 260,
        en: "Grand vegetative expansion. Water demand is peaking. Irrigate at regular 8-day intervals.",
        hi: "तेजी से बढ़वार की अवस्था। पानी की आवश्यकता सबसे अधिक है। प्रत्येक 8 दिनों के अंतराल पर निश्चित रूप से पानी दें।",
        gu: "મુખ્ય શારીરિક વૃદ્ધિ કાળ. પાણીની જરૂરિયાત વધુ છે. નિયમિત 8 દિવસના ગાળે પિયત આપો."
      },
      {
        minDay: 261,
        maxDay: 300,
        en: "Sugar accumulation initiated. Propping stalks prevents severe lodging from strong seasonal winds.",
        hi: "मिठास बनना शुरू। गन्ने के डंठल को बांधकर सहारा दें ताकि तेज हवाओं से फसल गिरने से बचे।",
        gu: "સુગર સંચય શરૂ. છોડને દોરી વડે બાંધી આપો જેથી ભારે પવનમાં શેરડી આડી ન પડી જાય."
      },
      {
        minDay: 301,
        maxDay: 330,
        en: "Maturity complete. Test brix readings before cutting closest to land roots for highest sugar.",
        hi: "पूर्ण परिपक्वता। अधिकतम मिठास पाने के लिए कटाई मुख्य जड़ के पास से ही भूमि स्तर पर करें।",
        gu: "સંપૂર્ણ પાક તૈયાર. વધુ ઉતારા માટે જમીન સપાટીથી નજીકથી શેરડી કાપવાની ભલામણ છે."
      }
    ],
    statusColor: "emerald"
  },
  {
    id: "corn",
    nameEn: "Maize (Corn)",
    nameHi: "मक्का",
    nameGu: "મકાઈ",
    durationDays: 100,
    defaultElapsed: 45,
    stages: [
      { nameEn: "Early Growth", nameHi: "प्रारंभिक बढ़वार", nameGu: "વહેલી વૃદ્ધિ", maxDay: 20 },
      { nameEn: "Knee-High Stage", nameHi: "घुटने तक ऊंचाई", nameGu: "ઘૂંટણ જેટલી વૃદ્ધિ", maxDay: 40 },
      { nameEn: "Tasseling", nameHi: "मंजरी निकलना", nameGu: "ચમરી આવવી", maxDay: 60 },
      { nameEn: "Silking Stage", nameHi: "धागे निकलना", nameGu: "મકાઈના કુમળા રેસા", maxDay: 75 },
      { nameEn: "Dough / Dent", nameHi: "दाना पुष्ट होना", nameGu: "દાણા ભરાવા", maxDay: 90 },
      { nameEn: "Maturity", nameHi: "परिपक्वता", nameGu: "પરિપક્વતા", maxDay: 100 }
    ],
    advisories: [
      {
        minDay: 0,
        maxDay: 20,
        en: "Ensure high zinc micronutrient levels. Maintain weed-free zones around young maize stalk.",
        hi: "जिंक सूक्ष्म पोषक तत्व पर्याप्त मात्रा में रखें। युवा पौधों के आसपास खरपतवार न उगने दें।",
        gu: "ઝીંક યુક્ત ખાતર આપો. નાના મકાઈના છોડ આસપાસ નીંદણ સાફ રાખો."
      },
      {
        minDay: 21,
        maxDay: 40,
        en: "Knee-high phase. Apply Urea fertilizer near stem roots. High nitrogen usage at this stage.",
        hi: "घुटने तक की बढ़वार। तने के पास यूरिया खाद डालें। इस अवस्था में भरपूर नाइट्रोजन की आवश्यकता होती है।",
        gu: "ઘૂંટણ સમાંતર અવસ્થા. થડ નજીક યુરિયા ખાતર આપો. આ દરમિયાન નાઇટ્રોજન સૌથી વધુ જરૂરી છે."
      },
      {
        minDay: 41,
        maxDay: 60,
        en: "Tassel emergence. Critical moisture stage! Even light water stress lowers kernel fillings.",
        hi: "मंजरी (नर भाग) निकलना। अत्यंत संवेदनशील अवस्था! पानी की हल्की कमी से दाने खाली रह सकते हैं।",
        gu: "ચમરી આવવાની અવસ્થા. અતિ નાજુક સમય! સામાન્ય પાવાની ખેંચ પણ દાણાના ભરાવને નુકસાન કરે."
      },
      {
        minDay: 61,
        maxDay: 75,
        en: "Silking (cob fibers) completed. Keep irrigation consistent to avoid pollination failures.",
        hi: "मक्का के भुट्टे पर रेशमी धागे निकलना समाप्त। परागण ठीक से होने के लिए नमी लगातार बनाए रखें।",
        gu: "રેસા બેસી ગયા છે. પરાગનયન પ્રક્રિયા સફળ રહે તે માટે પૂરતો ભેજ સાચવો."
      },
      {
        minDay: 76,
        maxDay: 90,
        en: "Dough conversion. Kernel sugars turn to starch. Apply organic boron to strengthen hulls.",
        hi: "दाना पकने की अवस्था। भुट्टे की मिठास स्टार्च में बदलती है। दानों को बढ़ाने के लिए बोरोन का छिड़काव करें।",
        gu: "દાણા ભરાવા. દૂધિયા અવસ્થામાંથી દાણા થાય છે. ભરાવદાર દાણા માટે ઓર્ગેનિક બોરોન દવા અજમાવો."
      },
      {
        minDay: 91,
        maxDay: 100,
        en: "Grain moisture drops below 25%. Cob hulls dry, kernels dent. Ready for primary stalk threshing.",
        hi: "दाने में नमी 25% से कम हो गई है। भुट्टे का खोल सूख गया है। अब कटाई-गहाई शुरू कर सकते हैं।",
        gu: "ભેજ ૨૫ ટકાથી નીચે ઊતરે છે. ઉપરના ફોતરાં સુકાવા લાગે છે. લણણી અને કણસલા તોડવા માટે યોગ્ય સમય."
      }
    ],
    statusColor: "amber"
  }
];

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const t = translations[language] || translations["en"];

  // User Profile Login State (initially null to require login screen)
  const [user, setUser] = useState<User | null>(null);

  // Navigation Panel State: 'dashboard' | 'crop-advisory' | 'weather' | 'disease-lab' | 'marketplace' | 'schemes' | 'bot-chat' | 'support'
  const [currentTab, setCurrentTab] = useState<string>("dashboard");

  // Marketplace sub-views state & search
  const [marketSubView, setMarketSubView] = useState<'listings' | 'pricing' | 'ledger'>('listings');
  const [marketSearch, setMarketSearch] = useState<string>("");

  // Negotiator Modal Form States
  const [negotiatingProduct, setNegotiatingProduct] = useState<Product | null>(null);
  const [offerPrice, setOfferPrice] = useState<number>(0);
  const [offerQty, setOfferQty] = useState<number>(10);
  const [offerMessage, setOfferMessage] = useState<string>("");

  // Direct Contract Offers Data List
  const [offers, setOffers] = useState<DirectOffer[]>([
    {
      id: "off-881",
      productId: "p1",
      productTitle: "Organic Basmati Paddy (Type 1121)",
      sellerName: "Sardar Gurbax Singh",
      buyerName: "Ankit Sharma",
      sellerPhone: "+91 98765 43210",
      offerPrice: 3750,
      qtyRequested: 40,
      message: "Namaskar, we can pay upfront in cash and secure local transport clearance within 2 days of delivery confirmation.",
      status: "pending",
      createdAt: "2026-05-21 18:45"
    }
  ]);

  // Global Multi-State for all dynamic features
  // 1. Weather
  const [weatherSearch, setWeatherSearch] = useState<string>("Bhopal, MP");
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(false);
  const [weatherCityName, setWeatherCityName] = useState<string>("Bhopal, MP");

  // 2. Crop advisory inputs & response
  const [soilType, setSoilType] = useState<string>("black");
  const [soilSeason, setSoilSeason] = useState<string>("kharif");
  const [waterAvailability, setWaterAvailability] = useState<string>("medium");
  const [recommendation, setRecommendation] = useState<CropSuggestion | null>(null);
  const [cropLoading, setCropLoading] = useState<boolean>(false);

  // 3. Smart Soil Calculator values
  const [calcAcreSize, setCalcAcreSize] = useState<number>(3);
  const [nitrogenGap, setNitrogenGap] = useState<number>(45);
  const [potashGap, setPotashGap] = useState<number>(20);
  const [calcBagsResult, setCalcBagsResult] = useState<string>("");

  // 4. AI Leaf Disease Scanner States
  const [selectedSpecimen, setSelectedSpecimen] = useState<string>("tomato_early_blight");
  const [diseaseInputFile, setDiseaseInputFile] = useState<string | null>(null);
  const [diseaseData, setDiseaseData] = useState<DiseaseAnalysis | null>(null);
  const [diseaseLoading, setDiseaseLoading] = useState<boolean>(false);

  // 5. Farmers Marketplace listings
  const [marketplace, setMarketplace] = useState<Product[]>(INITIAL_PRODUCTS);
  const [marketFilter, setMarketFilter] = useState<string>("all");
  const [postTitle, setPostTitle] = useState<string>("");
  const [postCategory, setPostCategory] = useState<string>("crops");
  const [postPrice, setPostPrice] = useState<number>(2800);
  const [postUnit, setPostUnit] = useState<string>("Quintal");
  const [postSellerName, setPostSellerName] = useState<string>("");
  const [postSellerPhone, setPostSellerPhone] = useState<string>("");
  const [postDescription, setPostDescription] = useState<string>("");
  const [postLocation, setPostLocation] = useState<string>("Bhopal, MP");
  const [adsSuccess, setAdsSuccess] = useState<boolean>(false);

  // 6. AI Chatbot system messages state
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string; time: string }>>([
    {
      sender: "bot",
      text: "Namaskar! Ask me questions about crops, organic fertilizer application, or tomato blight. मैं हिंदी और गुजराती भी समझता हूँ।",
      time: "03:18 AM"
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [chatLoading, setChatLoading] = useState<boolean>(false);

  // 7. IoT Live Simulation state
  const [iotTelemetry, setIotTelemetry] = useState<IoTData>({
    soilMoisture: 24,
    soilTemperature: 28,
    waterLevel: 78,
    nitrogen: 140,
    phosphorus: 48,
    potassium: 190,
    isPumpOn: false
  });
  const [telemetryHistory, setTelemetryHistory] = useState<number[]>([20, 22, 25, 24, 23, 22, 24]);
  
  // 8. Dashboard Harvest Tracker states
  const [selectedDashboardCropId, setSelectedDashboardCropId] = useState<string>("wheat");
  const [cropDaysElapsed, setCropDaysElapsed] = useState<number>(95);
  
  // 9. Theme Controller state (Day/Night mode)
  const [theme, setTheme] = useState<"day" | "night">("night");

  // Synchronous calculations for harvest timeline widget
  const activeCrop = HARVEST_CROPS_DATA.find(c => c.id === selectedDashboardCropId) || HARVEST_CROPS_DATA[0];
  const elapsedDays = Math.min(activeCrop.durationDays, Math.max(1, cropDaysElapsed));
  const percentProgress = Math.round((elapsedDays / activeCrop.durationDays) * 100);
  const currentStageIndex = activeCrop.stages.findIndex(st => elapsedDays <= st.maxDay);
  const currentStage = activeCrop.stages[currentStageIndex >= 0 ? currentStageIndex : activeCrop.stages.length - 1];
  const activeAdvisory = activeCrop.advisories.find(adv => elapsedDays >= adv.minDay && elapsedDays <= adv.maxDay) || activeCrop.advisories[0];
  const advisoryText = language === 'hi' ? activeAdvisory.hi : language === 'gu' ? activeAdvisory.gu : activeAdvisory.en;
  const daysRemaining = activeCrop.durationDays - elapsedDays;

  const getEstimatedHarvestDateString = () => {
    const baseDate = new Date("2026-05-22");
    baseDate.setDate(baseDate.getDate() + (activeCrop.durationDays - elapsedDays));
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    if (language === 'hi') {
      return baseDate.toLocaleDateString('hi-IN', options);
    } else if (language === 'gu') {
      return baseDate.toLocaleDateString('gu-IN', options);
    }
    return baseDate.toLocaleDateString('en-US', options);
  };

  const getSowingDateString = () => {
    const baseDate = new Date("2026-05-22");
    baseDate.setDate(baseDate.getDate() - elapsedDays);
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    if (language === 'hi') {
      return baseDate.toLocaleDateString('hi-IN', options);
    } else if (language === 'gu') {
      return baseDate.toLocaleDateString('gu-IN', options);
    }
    return baseDate.toLocaleDateString('en-US', options);
  };

  // Initial loads: Weather and Crop Suggestion default
  useEffect(() => {
    fetchWeather(weatherSearch);
    calculateCropPlan();
    
    // Auto simulated telemetry fluctuation over time
    const interval = setInterval(() => {
      setIotTelemetry(prev => {
        const pumpEffect = prev.isPumpOn ? 2 : (Math.random() > 0.6 ? -1 : 0);
        const newMoisture = Math.max(10, Math.min(95, prev.soilMoisture + pumpEffect + (Math.floor(Math.random() * 3) - 1)));
        const newTemp = Math.max(14, Math.min(48, prev.soilTemperature + (Math.floor(Math.random() * 3) - 1) * 0.4));
        const newWater = prev.isPumpOn ? Math.max(15, prev.waterLevel - 1) : Math.min(100, prev.waterLevel + (Math.random() > 0.8 ? 1 : 0));
        
        // Add new moisture data to history list
        setTelemetryHistory(hist => [...hist.slice(1), newMoisture]);

        return {
          ...prev,
          soilMoisture: parseFloat(newMoisture.toFixed(1)),
          soilTemperature: parseFloat(newTemp.toFixed(1)),
          waterLevel: parseFloat(newWater.toFixed(1))
        };
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // API Call: Weather Fetch
  const fetchWeather = async (targetCity: string) => {
    setWeatherLoading(true);
    try {
      const response = await fetch(`/api/weather?city=${encodeURIComponent(targetCity)}`);
      if (response.ok) {
        const data = await response.json();
        setWeatherData(data);
        setWeatherCityName(data.city);
      }
    } catch (e) {
      console.error("Error fetching agromet weather reporting", e);
    } finally {
      setWeatherLoading(false);
    }
  };

  // API Call: Crop recommendation fetch
  const calculateCropPlan = async () => {
    setCropLoading(true);
    try {
      const response = await fetch("/api/crop-recommendation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ soilType, season: soilSeason, waterAvailability })
      });
      if (response.ok) {
        const data = await response.json();
        setRecommendation(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setCropLoading(false);
    }
  };

  // Helper: Client-only immediate soil fertilizer calculator
  const handleComputeSoilCalculator = () => {
    const totalBags = Math.round((calcAcreSize * (nitrogenGap * 0.45 + potashGap * 0.25)) / 10);
    setCalcBagsResult(
      t.calcSoilResult.replace("{bags}", Math.max(1, totalBags).toString())
    );
  };

  // File Upload base64 read helper
  const handleLeafImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setDiseaseInputFile(reader.result as string);
        setSelectedSpecimen(""); // Clear sample select to indicate file is active
      };
      reader.readAsDataURL(file);
    }
  };

  // API Call: Analyze Pathologist Scan
  const handleAnalyzeDisease = async () => {
    setDiseaseLoading(true);
    setDiseaseData(null);
    try {
      let b64Payload = diseaseInputFile;
      let cType = "general";
      
      // If no custom file is uploaded, use the sample leaf specimen base64
      if (!b64Payload && selectedSpecimen) {
        const spec = LEAF_SAMPLES[selectedSpecimen as keyof typeof LEAF_SAMPLES];
        if (spec) {
          b64Payload = spec.base64;
          cType = spec.cropType;
        }
      }

      if (!b64Payload) {
        alert("Please upload a leaf picture or pick one of our sample specimens first.");
        setDiseaseLoading(false);
        return;
      }

      const response = await fetch("/api/disease-detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ base64Image: b64Payload, cropType: cType })
      });

      if (response.ok) {
        const data = await response.json();
        setDiseaseData(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setDiseaseLoading(false);
    }
  };

  // Farmer Listing publisher
  const handleAddMandiListing = (e: FormEvent) => {
    e.preventDefault();
    if (!postTitle || !postSellerName || !postSellerPhone) {
      alert("Please fill out Title, Seller Name and Mobile Contact Phone.");
      return;
    }

    const newAd: Product = {
      id: "ad-" + Date.now(),
      title: postTitle,
      category: postCategory as any,
      price: postPrice,
      unit: postUnit,
      sellerName: postSellerName,
      sellerPhone: postSellerPhone,
      location: postLocation || "India Region",
      description: postDescription || "Fresh high-quality agricultural yield direct from local fields.",
      image: "https://images.unsplash.com/photo-1595111028557-d1be20de3552?auto=format&fit=crop&q=80&w=400",
      createdAt: new Date().toISOString().split('T')[0]
    };

    setMarketplace([newAd, ...marketplace]);
    setPostTitle("");
    setPostSellerName("");
    setPostSellerPhone("");
    setPostDescription("");
    setAdsSuccess(true);
    setTimeout(() => setAdsSuccess(false), 3000);
  };

  // API Call: Chat Assistant Send Command
  const handleSendChatMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsgText = chatInput;
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const updatedMessages = [...chatMessages, { sender: "user" as const, text: userMsgText, time: timeStr }];
    setChatMessages(updatedMessages);
    setChatInput("");
    setChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ sender: m.sender, text: m.text })),
          language: language
        })
      });

      if (response.ok) {
        const data = await response.json();
        setChatMessages(prev => [
          ...prev, 
          { 
            sender: "bot", 
            text: data.reply, 
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
          }
        ]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setChatLoading(false);
    }
  };

  // Offer negotiation helper functions
  const handleAcceptOffer = (id: string) => {
    setOffers(prev => prev.map(o => o.id === id ? { ...o, status: 'accepted' as const } : o));
  };

  const handleDeclineOffer = (id: string) => {
    setOffers(prev => prev.map(o => o.id === id ? { ...o, status: 'declined' as const } : o));
  };

  const handleAddOffer = (newOffer: DirectOffer) => {
    setOffers(prev => [newOffer, ...prev]);
  };

  const submitNegotiation = (e: FormEvent) => {
    e.preventDefault();
    if (!negotiatingProduct) return;
    const newOffer: DirectOffer = {
      id: "off-" + Math.floor(1000 + Math.random() * 9000),
      productId: negotiatingProduct.id,
      productTitle: negotiatingProduct.title,
      sellerName: negotiatingProduct.sellerName,
      buyerName: user ? user.name : "Ankit Sharma",
      sellerPhone: negotiatingProduct.sellerPhone,
      offerPrice: offerPrice,
      qtyRequested: offerQty,
      message: offerMessage,
      status: "pending",
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };
    handleAddOffer(newOffer);
    setNegotiatingProduct(null);
    setOfferMessage("");
    setMarketSubView('ledger'); // Automatically jump to ledger to show progress
  };

  // Nav Links setup for responsive sidebar iteration
  const navItems = [
    { id: "dashboard", label: t.navDashboard, icon: LayoutDashboard },
    { id: "crop-advisory", label: t.navCropGuide, icon: Sprout },
    { id: "weather", label: t.navWeather, icon: CloudSun },
    { id: "disease-lab", label: t.navDisease, icon: ShieldCheck },
    { id: "marketplace", label: t.navMarketplace, icon: ShoppingBag },
    { id: "schemes", label: "Govt Schemes", icon: Layers },
    { id: "bot-chat", label: t.aiAssistant, icon: Bot },
    { id: "support", label: language === 'hi' ? "ग्राहक सहायता" : language === 'gu' ? "સહાયતા કેન્દ્ર" : "Helpdesk Support", icon: HelpCircle }
  ];

  const filteredMarketplace = marketplace.filter(p => {
    const matchesCategory = marketFilter === "all" ? true : p.category === marketFilter;
    const matchesSearch = marketSearch.trim() === "" ? true : 
      p.title.toLowerCase().includes(marketSearch.toLowerCase()) || 
      p.description.toLowerCase().includes(marketSearch.toLowerCase()) ||
      p.location.toLowerCase().includes(marketSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (!user) {
    return <Login onLoginSuccess={setUser} language={language} />;
  }

  return (
    <div className={`min-h-screen ${theme === "day" ? "theme-day bg-[#f4f6f4] text-[#121a12]" : "bg-[#060806] text-[#E0E7E0]"} font-sans flex flex-col md:flex-row antialiased relative transition-colors duration-300`}>
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-emerald-500/[0.02] rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-amber-500/[0.01] rounded-full blur-[120px] pointer-events-none z-0" />

      {/* SIDEBAR NAVIGATION PANEL */}
      <aside className="w-full md:w-64 bg-black/30 border-b md:border-b-0 md:border-r border-white/[0.06] backdrop-blur-2xl flex flex-col shrink-0 relative z-20">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-950/20">
              <Sprout className="w-5.5 h-5.5 text-emerald-400" />
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-white block font-sans">KisanSeva</span>
              <span className="text-[9px] text-[#4ADE80] uppercase tracking-widest font-black block">AgriSmart AI</span>
            </div>
          </div>
          
          {/* Language Selector in Sidebar */}
          <div className="mb-6 p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-md">
            <label className="text-[9px] text-zinc-400 uppercase tracking-widest block mb-2 font-black">
              <Globe className="w-3.5 h-3.5 inline mr-1.5 text-emerald-400" />
              {t.languageLabel}
            </label>
            <div className="grid grid-cols-3 gap-1">
              <button 
                onClick={() => setLanguage("en")}
                className={`text-[10px] py-1.5 rounded-lg transition-all font-bold cursor-pointer ${language === 'en' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/10' : 'text-zinc-400 hover:text-white hover:bg-white/[0.03]'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLanguage("hi")}
                className={`text-[10px] py-1.5 rounded-lg transition-all font-bold cursor-pointer ${language === 'hi' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/10' : 'text-zinc-400 hover:text-white hover:bg-white/[0.03]'}`}
              >
                हिंदी
              </button>
              <button 
                onClick={() => setLanguage("gu")}
                className={`text-[10px] py-1.5 rounded-lg transition-all font-bold cursor-pointer ${language === 'gu' ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/10' : 'text-zinc-400 hover:text-white hover:bg-white/[0.03]'}`}
              >
                ગુજ
              </button>
            </div>
          </div>
 
          <nav className="space-y-1">
            {navItems.map((item) => {
              const IconComp = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-150 text-left font-bold text-xs uppercase tracking-wider group cursor-pointer ${
                    isActive 
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shadow-inner" 
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.02]"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <IconComp className={`w-4 h-4 transition-colors ${isActive ? "text-emerald-400" : "text-zinc-400 group-hover:text-white"}`} />
                    {item.label}
                  </span>
                  {isActive && <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.8)]" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Promo widget at Sidebar base */}
        <div className="mt-auto p-5 hidden md:block">
          <div className="bg-gradient-to-br from-white/[0.02] to-transparent p-4.5 rounded-2xl border border-white/[0.06] backdrop-blur-md">
            <span className="text-[8px] bg-emerald-500/15 text-emerald-400 font-black px-2 py-0.5 rounded uppercase tracking-widest mb-2.5 inline-block">
              Precision Crop Care
            </span>
            <p className="text-[11px] text-zinc-400 leading-relaxed mb-3.5">
              Enable instant agronomist diagnosis & smart disease diagnostics.
            </p>
            <button 
              onClick={() => setCurrentTab("bot-chat")}
              className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 font-sans font-black text-black text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-[0_4px_12px_rgba(16,185,129,0.2)] cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              <span>Ask AI Advisor</span>
            </button>
          </div>
        </div>
      </aside>

      {/* CORE CONTENT PLATFORM SCREEN */}
      <main className="flex-1 flex flex-col min-w-0 relative z-10">
        
        {/* HEADER AREA */}
        <header className="h-16 border-b border-white/[0.06] px-4 sm:px-8 flex items-center justify-between bg-black/20 backdrop-blur-3xl shrink-0 sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="text-xs font-semibold text-zinc-300">
              {language === 'hi' ? "विशेषज्ञ क्षेत्रीय केंद्र:" : language === 'gu' ? "સ્થાનિક સબ સ્ટેશન:" : "Agromet Region:"}{" "}
              <span className="text-emerald-400 font-bold italic">{weatherCityName}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <div className="hidden sm:flex items-center gap-2 text-[10px] bg-white/[0.03] border border-white/[0.08] px-3 py-1 rounded-full text-zinc-400 uppercase tracking-widest font-mono">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
              <span>IoT Telemetry Synced</span>
            </div>

            {/* HIGH END THEME TOGGLE: DAY & NIGHT MODE */}
            <div className="flex items-center">
              <button 
                onClick={() => setTheme(prev => prev === 'day' ? 'night' : 'day')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-black uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer ${
                  theme === 'day'
                    ? 'bg-amber-100/80 hover:bg-amber-200/95 border-[#D97706]/20 text-[#7C2D12]'
                    : 'bg-white/[0.03] hover:bg-white/[0.08] border-white/[0.08] text-amber-400 hover:text-amber-300'
                }`}
                title={theme === 'day' ? "Switch to Night Mode (डार्क थीम)" : "Switch to Day Mode (लाइट थीम)"}
              >
                {theme === 'day' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#B45309]" />
                    <span className="hidden sm:inline">{language === 'hi' ? "दिन" : language === 'gu' ? "દિન" : "Day"}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-amber-400" />
                    <span className="hidden sm:inline">{language === 'hi' ? "रात" : language === 'gu' ? "રાત્રિ" : "Night"}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-xs font-black text-white leading-none">{user?.name || "Visitor"}</p>
                <p className="text-[9px] text-[#4ADE80] font-mono mt-1">Agri-ID: {user?.agriId || "Guest"}</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-950/20 border border-[#44AF69]/30 flex items-center justify-center text-emerald-400 text-xs font-black shadow relative group cursor-pointer">
                <span>{user?.avatar || "V"}</span>
                
                {/* Logout drop overlay */}
                <button 
                  onClick={() => setUser(null)}
                  className="absolute right-0 top-11 bg-red-950/95 border border-red-800/40 text-red-200 text-[10px] px-3 py-1.5 rounded-xl hidden group-hover:block whitespace-nowrap font-bold hover:bg-rose-900 transition-colors cursor-pointer z-50 shadow-xl"
                >
                  Log Out
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* CONTAINER VIEWPORTS */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          
          {/* VIEW: DASHBOARD PANEL */}
          {currentTab === "dashboard" && (
            <div className="space-y-8">
              
              {/* HERO CARD - AI POWER ADVISORY PANEL */}
              <div className="bg-cover bg-center rounded-3xl p-6 sm:p-8 border border-white/[0.08] relative overflow-hidden shadow-2xl"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=1200")' }}>
                
                {/* Deep atmospheric dark color gradient over agriculture photo layout */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-transparent z-0" />
                
                <div className="relative z-10 max-w-2xl text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 text-[10px] font-black tracking-widest uppercase mb-4 font-mono">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Gemini AI Agronomy Advice</span>
                  </div>
                  <h2 className="text-2xl sm:text-3.5xl font-serif font-light text-white leading-snug">
                    {language === 'hi' ? "फसल उपज " : language === 'gu' ? "પાક ઉત્પાદન વધારો " : "Maximize Output of "}<span className="text-emerald-400 font-bold">Cotton & Wheat</span>
                  </h2>
                  <p className="text-zinc-300 text-xs mt-3 leading-relaxed">
                    {language === 'hi' 
                       ? "मिट्टी की वर्तमान नमी 24% और आर्द्रता को देखते हुए, रविवार शाम तक नाइट्रोजन यूरिया का हल्का बुरकाव तथा माइक्रो-पोषक तत्वों का उपयोग करने की सलाह दी जाती है।"
                       : language === 'gu'
                       ? "જમીનની હાલ ભેજ ક્ષમતા ૨૪% અને હવામાન ધ્યાને રાખી રવિવાર સાંજ સુધીમાં હળવું પિયત અને ઓર્ગેનિક દવા છંટકાવની ભલામણ છે."
                       : "Based on real-time soil node moisture (24.0%) scan and incoming warm weather fronts, we recommend executing high-precision organic foliar fertilization before Sunday afternoon."}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 mt-6">
                    <button 
                      onClick={() => setCurrentTab("crop-advisory")}
                      className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase text-[10px] tracking-wider rounded-xl transition-all cursor-pointer shadow-lg shadow-emerald-500/10"
                    >
                      {language === 'hi' ? "फसल गाइड देखें" : language === 'gu' ? "પાક સલાહ જુઓ" : "Get Detailed Crop Recommendation"}
                    </button>
                    <button 
                      onClick={() => setCurrentTab("bot-chat")}
                      className="px-5 py-2.5 bg-transparent border border-white/20 hover:border-white/40 text-white font-black uppercase text-[10px] tracking-wider rounded-xl transition-colors cursor-pointer"
                    >
                      {language === 'hi' ? "सलाहबॉट से पूछें" : language === 'gu' ? "એઆઈ સલાહકાર" : "Ask KisanSeva Bot"}
                    </button>
                  </div>
                </div>

                <div className="absolute right-6 bottom-4 opacity-10 hidden lg:block">
                  <Sprout className="w-40 h-40 text-emerald-400" />
                </div>
              </div>

              {/* IoT TELEMETRY & LIVE MOISTURE SIMULATOR ROW */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* 1. IoT Sensor Grid (8 columns on lg) */}
                <div className="lg:col-span-8 bg-zinc-950/40 border border-white/[0.06] backdrop-blur-3xl rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <Cpu className="w-5 h-5 text-emerald-400" />
                        <h3 className="font-sans text-base font-black uppercase tracking-wider text-white">
                          {t.dashHeader}
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/25">
                        Node-ID: #K7-MandiGlow
                      </span>
                    </div>

                    {/* Sensor Widgets Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      
                      {/* Soil Moisture */}
                      <div className="bg-white/[0.02] p-4 rounded-2xl border border-white/[0.04] text-left transition-all hover:bg-white/[0.04]">
                        <div className="flex items-center justify-between text-zinc-400 mb-2 text-xs">
                          <span className="font-bold">{t.iotMoisture}</span>
                          <Droplets className="w-4 h-4 text-sky-400" />
                        </div>
                        <p className="text-3xl font-black text-white font-sans">{iotTelemetry.soilMoisture}%</p>
                        <span className="text-[10px] text-emerald-400 font-bold block mt-1.5 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                          Optimal Range
                        </span>
                      </div>

                      {/* Soil Temperature */}
                      <div className="bg-white/[0.02] p-4 rounded-2xl border border-white/[0.04] text-left transition-all hover:bg-white/[0.04]">
                        <div className="flex items-center justify-between text-zinc-400 mb-2 text-xs">
                          <span className="font-bold">{t.iotTemp}</span>
                          <Thermometer className="w-4 h-4 text-rose-400" />
                        </div>
                        <p className="text-3xl font-black text-white font-sans">{iotTelemetry.soilTemperature}°C</p>
                        <span className="text-[10px] text-amber-400 font-bold block mt-1.5 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
                          Warming Trend
                        </span>
                      </div>

                      {/* Borewell Water Level */}
                      <div className="bg-white/[0.02] p-4 rounded-2xl border border-white/[0.04] text-left transition-all hover:bg-white/[0.04]">
                        <div className="flex items-center justify-between text-zinc-400 mb-2 text-xs">
                          <span className="font-bold">{t.iotWater}</span>
                          <Waves className="w-4 h-4 text-teal-400" />
                        </div>
                        <p className="text-3xl font-black text-white font-sans">{iotTelemetry.waterLevel}%</p>
                        <span className="text-[10px] text-emerald-400 font-bold block mt-1.5 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                          Stable Aquifer
                        </span>
                      </div>

                      {/* Nitrogen, Phosphorus, Potassium */}
                      <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/[0.04] text-left col-span-2 sm:col-span-3">
                        <p className="text-[11px] text-zinc-400 uppercase tracking-wider font-extrabold mb-3">{t.iotNutrient} (Optimal values mg/kg)</p>
                        <div className="grid grid-cols-3 gap-3">
                          <div className="bg-white/[0.02] border border-white/[0.06] p-3 rounded-xl text-center">
                            <span className="text-[10px] text-amber-400 font-bold block uppercase tracking-wider font-sans">Nitrogen (N)</span>
                            <p className="text-xl font-black text-white mt-1">{iotTelemetry.nitrogen}</p>
                          </div>
                          <div className="bg-white/[0.02] border border-white/[0.06] p-3 rounded-xl text-center">
                            <span className="text-[10px] text-orange-400 font-bold block uppercase tracking-wider font-sans">Phosp. (P)</span>
                            <p className="text-xl font-black text-white mt-1">{iotTelemetry.phosphorus}</p>
                          </div>
                          <div className="bg-white/[0.02] border border-white/[0.06] p-3 rounded-xl text-center">
                            <span className="text-[10px] text-teal-400 font-bold block uppercase tracking-wider font-sans">Potass. (K)</span>
                            <p className="text-xl font-black text-white mt-1">{iotTelemetry.potassium}</p>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Manual Water Pump Multi-state Controller */}
                  <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="text-left">
                      <p className="text-xs font-bold text-white uppercase tracking-wider">{t.isPumpOn}</p>
                      <span className={`text-xs flex items-center gap-1.5 mt-1.5 ${iotTelemetry.isPumpOn ? "text-emerald-400 font-bold" : "text-zinc-400"}`}>
                        <span className={`w-2.5 h-2.5 rounded-full ${iotTelemetry.isPumpOn ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] animate-pulse" : "bg-zinc-600"}`} />
                        {iotTelemetry.isPumpOn ? t.pumpActive : t.pumpInactive}
                      </span>
                    </div>

                    <button
                      onClick={() => setIotTelemetry(p => ({ ...p, isPumpOn: !p.isPumpOn }))}
                      className={`px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg ${
                        iotTelemetry.isPumpOn 
                          ? "bg-rose-500/10 text-rose-400 border border-rose-500/35 hover:bg-rose-500/20"
                          : "bg-emerald-500 text-black hover:bg-emerald-600 font-black shadow-emerald-500/10"
                      }`}
                    >
                      <RefreshCw className="w-4 h-4" />
                      {t.togglePumpBtn}
                    </button>
                  </div>
                </div>

                {/* 2. Visual IoT Line-Graph simulation (4 columns on lg) */}
                <div className="lg:col-span-4 bg-zinc-950/40 border border-white/[0.06] backdrop-blur-3xl rounded-3xl p-6 sm:p-8 flex flex-col justify-between text-left shadow-xl">
                  <div>
                    <h3 className="font-sans text-xs font-black uppercase tracking-wider text-white mb-2">
                      {t.chartTitle}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                      Historical relative Soil micro-moisture trendline plotted over the last 30 minutes.
                    </p>

                    {/* SVG Drawn Line graph based on reactive state array */}
                    <div className="h-28 bg-black/40 rounded-2xl relative overflow-hidden flex items-end p-4 border border-white/[0.06]">
                      <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="glowGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10B981" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        {/* Shaded Area */}
                        <path 
                          d={`M 0 30 L 0 ${30 - telemetryHistory[0]/3}
                             ${telemetryHistory.map((val, idx) => `L ${(idx / (telemetryHistory.length - 1)) * 100} ${30 - val/3}`).join(" ")}
                             L 100 30 Z`}
                          fill="url(#glowGrad)" 
                        />
                        {/* Actual Line */}
                        <path 
                          d={telemetryHistory.map((val, idx) => `
                            ${idx === 0 ? "M" : "L"} ${(idx / (telemetryHistory.length - 1)) * 100} ${30 - val/3}
                          `).join(" ")}
                          fill="none" 
                          stroke="#10B981" 
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                      {/* Live Indicator Dot at current value */}
                      <span className="absolute right-4 top-4 bg-emerald-500/10 text-emerald-400 font-mono text-[9px] px-2 py-0.5 rounded border border-emerald-500/25 font-bold uppercase tracking-wider flex items-center gap-1 animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Live Feed
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-zinc-400 mt-2 font-mono">
                      <span>30m ago</span>
                      <span>15m ago</span>
                      <span>Now</span>
                    </div>
                  </div>

                  {/* Warning ticker */}
                  <div className="mt-6 p-4 bg-amber-500/5 border border-amber-500/15 rounded-2xl flex items-start gap-3 text-xs text-amber-200">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-black text-amber-300 uppercase tracking-wider text-[10px]">{weatherData && weatherData.rainProbability > 50 ? "Incoming Rains Alert" : "Normal Aquifer Report"}</p>
                      <p className="text-[11px] text-zinc-400 leading-snug mt-1">
                        {weatherData && weatherData.rainProbability > 50 
                          ? "High rain probability detected soon. Pause custom pump. Wheat sowing looks highly favorable." 
                          : "Expected atmospheric conditions are warm and consistent. Ideal for regular seed planting."}
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* HARVEST TIMELINE TRACKER COMPONENT */}
              <div className="bg-zinc-950/40 border border-white/[0.06] backdrop-blur-3xl rounded-3xl p-6 sm:p-8 text-left shadow-xl space-y-6">
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.06] pb-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex items-center justify-center shadow-md">
                      <Clock className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <h2 className="text-lg font-black uppercase tracking-wider text-white">
                        {language === 'hi' ? "फसल कटाई समय-सारणी" : language === 'gu' ? "પાક લણણી સમયપત્રક" : "Interactive Harvest Master Pipeline"}
                      </h2>
                      <p className="text-xs text-zinc-400 mt-1">
                        {language === 'hi'
                          ? "चयनित फसल के आधार पर बोने से लेकर कटाई तक के चरणों, विकास टूल और कृषि विज्ञान सलाहों को ट्रैक करें।"
                          : language === 'gu'
                          ? "પસંદ કરેલા પાકના વાવેતરથી લણણી સુધીના તબક્કા અને કૃષિ વિજ્ઞાન માર્ગદર્શનની લાઈવ ટ્રેકિંગ સમયપત્રક."
                          : "Configure growing days of field crops to monitor progress percentages, stage shifts, and real-time agronomic alerts."}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/25 font-bold uppercase tracking-wider">
                      📊 Stage: {language === 'hi' ? currentStage.nameHi : language === 'gu' ? currentStage.nameGu : currentStage.nameEn}
                    </span>
                  </div>
                </div>

                {/* 1. Crop Selectors tabs */}
                <div>
                  <h4 className="text-xs font-black uppercase text-zinc-300 tracking-wider mb-3">
                    {language === 'hi' ? "सक्रिय फसल चुनें" : language === 'gu' ? "ખેતરના પાકની પસંદગી" : "1. Select Active Field Crop"}
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                    {HARVEST_CROPS_DATA.map((crop) => {
                      const isActive = crop.id === selectedDashboardCropId;
                      const displayName = language === 'hi' ? crop.nameHi : language === 'gu' ? crop.nameGu : crop.nameEn;
                      return (
                        <button
                          key={crop.id}
                          onClick={() => {
                            setSelectedDashboardCropId(crop.id);
                            // Auto-set standard day
                            setCropDaysElapsed(crop.defaultElapsed);
                          }}
                          className={`p-3.5 rounded-2xl border text-center transition-all duration-200 cursor-pointer ${
                            isActive
                              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/40 shadow-inner"
                              : "bg-white/[0.01] text-zinc-400 border-white/[0.04] hover:bg-white/[0.03] hover:text-white"
                          }`}
                        >
                          <span className="block font-black text-sm">{displayName}</span>
                          <span className="block text-[9px] text-zinc-400 font-bold mt-1 font-mono uppercase tracking-wider">
                            🕒 {crop.durationDays} {language === 'hi' ? "दिन चक्र" : language === 'gu' ? "દિવસો" : "Days Cycle"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Interactive simulator control */}
                <div className="bg-white/[0.01] border border-white/[0.04] rounded-2xl p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-4 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">
                        {language === 'hi' ? "समय यात्रा (दिन खिसकाएं)" : language === 'gu' ? "સમયરેખા નિયત કરો (દિવસ)" : "2. Simulator: Elapsed Days"}
                      </h4>
                    </div>
                    <p className="text-[11px] text-zinc-400 leading-snug">
                      {language === 'hi'
                        ? "चक्र के अलग-अलग चरणों की लाइव सलाह देखने के लिए स्लाइडर को आगे-पीछे घुमाएँ।"
                        : language === 'gu'
                        ? "પાક ચક્રના વિવિધ તબક્કા અને વણઝાર જોવા માટે સ્લાઈડર આગળ-પાછળ કરો."
                        : "Slide the current position to trigger stage changes and custom diagnostic suggestions."}
                    </p>
                  </div>
                  
                  <div className="md:col-span-8 flex flex-col sm:flex-row items-center gap-4">
                    <button 
                      onClick={() => setCropDaysElapsed(prev => Math.max(1, prev - 5))}
                      disabled={cropDaysElapsed <= 1}
                      className="px-3.5 py-2.5 bg-white/[0.02] hover:bg-white/[0.08] active:bg-white/[0.1] border border-white/[0.06] text-white rounded-xl text-xs font-bold transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                    >
                      ◀ -5 {language === 'hi' ? "दिन" : language === 'gu' ? "દિવસ" : "Days"}
                    </button>

                    <div className="flex-1 w-full flex items-center gap-3">
                      <input 
                        type="range"
                        min="1"
                        max={activeCrop.durationDays}
                        value={cropDaysElapsed}
                        onChange={(e) => setCropDaysElapsed(parseInt(e.target.value) || 1)}
                        className="flex-1 h-2.5 bg-black/40 rounded-lg appearance-none cursor-pointer accent-emerald-400 focus:outline-none transition-all"
                      />
                      <span className="w-24 text-center font-mono font-black text-xs bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-xl border border-emerald-500/25">
                        Day {cropDaysElapsed}
                      </span>
                    </div>

                    <button 
                      onClick={() => setCropDaysElapsed(prev => Math.min(activeCrop.durationDays, prev + 5))}
                      disabled={cropDaysElapsed >= activeCrop.durationDays}
                      className="px-3.5 py-2.5 bg-white/[0.02] hover:bg-white/[0.08] active:bg-white/[0.1] border border-white/[0.06] text-white rounded-xl text-xs font-bold transition-all disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                    >
                      +5 {language === 'hi' ? "दिन" : language === 'gu' ? "દિવસ" : "Days"} ▶
                    </button>
                  </div>
                </div>

                {/* 3. High Quality Graphical progress bar / timeline nodes */}
                <div className="space-y-6 pt-4">
                  <div className="relative">
                    
                    {/* Track Background Line */}
                    <div className="absolute top-7 left-3 right-3 h-1.5 bg-white/[0.04] rounded-full z-0" />
                    
                    {/* Progress Fill Line */}
                    <div 
                      className="absolute top-7 left-3 h-1.5 bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full z-10 shadow-lg shadow-emerald-500/20 transition-all duration-300"
                      style={{ width: `calc(${percentProgress}% - 8px)` }}
                    />

                    {/* Milestone Dots */}
                    <div className="relative z-20 flex justify-between px-3">
                      {activeCrop.stages.map((st, idx) => {
                        const stDay = st.maxDay;
                        const isCompleted = elapsedDays >= stDay;
                        const isActive = idx === currentStageIndex;
                        const labelText = language === 'hi' ? st.nameHi : language === 'gu' ? st.nameGu : st.nameEn;
                        
                        return (
                          <div key={idx} className="flex flex-col items-center">
                            {/* Day number count at top */}
                            <span className="text-[9px] font-mono font-black text-zinc-500 tracking-wider mb-2.5">
                              Day {stDay}
                            </span>
                            
                            {/* Visual circle node */}
                            <button
                              onClick={() => setCropDaysElapsed(stDay)}
                              className={`w-4 h-4 rounded-full border-2 transition-all duration-300 cursor-pointer flex items-center justify-center ${
                                isCompleted
                                  ? "bg-emerald-500 border-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
                                  : isActive 
                                  ? "bg-black border-emerald-400 h-4 w-4 ring-4 ring-emerald-500/15 animate-pulse"
                                  : "bg-[#090b09] border-white/10"
                              }`}
                              title={`Set simulator to Day ${stDay} (${labelText})`}
                            >
                              {isCompleted && (
                                <span className="block w-1.5 h-1.5 rounded-full bg-black" />
                              )}
                            </button>

                            {/* Milestone label at bottom */}
                            <span className={`text-[10px] font-bold mt-2.5 max-w-[70px] truncate text-center transition-colors ${
                              isActive 
                                ? "text-emerald-400 font-extrabold uppercase" 
                                : isCompleted 
                                ? "text-zinc-300 font-semibold" 
                                : "text-zinc-500"
                            }`}>
                              {labelText}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                  </div>
                </div>

                {/* 4. Live calculated outcomes & active Agronomy advisories */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-4">
                  
                  {/* Left stats cards */}
                  <div className="md:col-span-5 grid grid-cols-2 gap-4">
                    <div className="bg-white/[0.02] border border-white/[0.04] p-4 rounded-2xl">
                      <span className="text-[10px] text-zinc-400 uppercase tracking-widest block font-black">
                        📅 {language === 'hi' ? "बुवाई की तिथि" : language === 'gu' ? "વાવેતર તારીખ" : "Estimated Sowing"}
                      </span>
                      <p className="text-xs font-black text-white mt-2 leading-tight">
                        {getSowingDateString()}
                      </p>
                      <span className="text-[9px] text-zinc-500 block mt-1 font-semibold">
                        ({elapsedDays} {language === 'hi' ? "दिन पहले" : language === 'gu' ? "દિવસ પૂર્વે" : "days ago"})
                      </span>
                    </div>

                    <div className="bg-white/[0.02] border border-white/[0.04] p-4 rounded-2xl">
                      <span className="text-[10px] text-zinc-400 uppercase tracking-widest block font-black">
                        🚜 {language === 'hi' ? "कटाई की तिथि" : language === 'gu' ? "લણણી સમયગાળો" : "Expected Harvest"}
                      </span>
                      <p className="text-xs font-black text-emerald-400 mt-2 leading-tight">
                        {getEstimatedHarvestDateString()}
                      </p>
                      <span className="text-[9px] text-zinc-500 block mt-1 font-semibold">
                        ({daysRemaining <= 0 ? (language === 'hi' ? "कटाई के लिए तैयार" : language === 'gu' ? "પાક તૈયાર!" : "Harvest Ready!") : `${daysRemaining} ${language === 'hi' ? "दिन शेष" : language === 'gu' ? "દિવસો બાકી" : "days remaining"}`})
                      </span>
                    </div>

                    <div className="col-span-2 bg-white/[0.02] border border-emerald-500/25 p-3 rounded-full text-center bg-emerald-500/5">
                      <span className="text-xs font-bold text-emerald-400">
                        🚀 {percentProgress}% {language === 'hi' ? "जीवन चक्र पूरा" : language === 'gu' ? "ચક્ર પૂર્ણ" : "Growth Completed"}
                      </span>
                    </div>
                  </div>

                  {/* Right Advisory box */}
                  <div className="md:col-span-7 bg-white/[0.02] border border-white/[0.04] p-5 rounded-2xl flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 mb-2.5">
                        <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                        <span className="text-[10px] text-emerald-400 uppercase tracking-widest block font-black">
                          {language === 'hi' ? "सक्रिय चरण की कृषि सलाह" : language === 'gu' ? "લાઈવ પાક નિદાન સલાહ" : "Active Stage Agronomic Advisory"}
                        </span>
                      </div>
                      
                      <p className="text-xs text-white leading-relaxed font-semibold">
                        {advisoryText}
                      </p>
                    </div>

                    <div className="border-t border-white/[0.04] pt-3 mt-4 flex items-center justify-between text-[10px] text-zinc-400 font-mono">
                      <span>📌 {language === 'hi' ? "सिफारिश श्रेणी: सामान्य" : language === 'gu' ? "પ્રમાણભૂત માર્ગદર્શન" : "Recommendation: Standard"}</span>
                      <span className="text-emerald-400 font-bold">✓ Verified by KisanSeva AI</span>
                    </div>
                  </div>

                </div>

              </div>

              {/* SOIL HEALTH CALCULATOR MODULE */}
              <div className="bg-zinc-950/40 border border-white/[0.06] backdrop-blur-3xl rounded-3xl p-6 sm:p-8 text-left shadow-xl">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator className="w-5 h-5 text-emerald-400" />
                  <h3 className="font-sans text-base font-black uppercase tracking-wider text-white">
                    {t.soilCalculatorTitle}
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                  Estimate the precise number of Standard Fertilizer Bags (NPK base) required based on your farming scale and nitrogen deficit counts.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Acre size */}
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-400 block font-bold uppercase tracking-wider">{t.cropLength}</label>
                    <input 
                      type="number"
                      value={calcAcreSize} 
                      onChange={(e) => setCalcAcreSize(parseFloat(e.target.value) || 1)}
                      className="w-full bg-black/40 border border-white/[0.06] text-white p-3.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors font-semibold"
                      min="1"
                    />
                  </div>

                  {/* Nitrogen gap */}
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-400 block font-bold uppercase tracking-wider">{t.nitrogenGoal}</label>
                    <input 
                      type="number"
                      value={nitrogenGap} 
                      onChange={(e) => setNitrogenGap(parseInt(e.target.value) || 1)}
                      className="w-full bg-black/40 border border-white/[0.06] text-white p-3.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors font-semibold"
                    />
                  </div>

                  {/* Potash gap */}
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-400 block font-bold uppercase tracking-wider">{t.potashGoal}</label>
                    <input 
                      type="number"
                      value={potashGap} 
                      onChange={(e) => setPotashGap(parseInt(e.target.value) || 1)}
                      className="w-full bg-black/40 border border-white/[0.06] text-white p-3.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors font-semibold"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <button 
                    onClick={handleComputeSoilCalculator}
                    className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-black font-black uppercase text-xs tracking-wider rounded-xl transition-all cursor-pointer shadow-lg shadow-emerald-500/10"
                  >
                    {t.calcSoilBtn}
                  </button>

                  {calcBagsResult && (
                    <div className="bg-emerald-500/5 p-4.5 rounded-2xl border border-emerald-500/20 text-xs text-emerald-300 flex-1 flex items-center gap-2.5 max-w-2xl font-medium">
                      <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span>{calcBagsResult}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* ACTIVE INDIAN SUBSIDIES QUICK TILES */}
              <div className="bg-zinc-950/40 border border-white/[0.06] backdrop-blur-3xl rounded-3xl p-6 sm:p-8 text-left shadow-xl">
                <h3 className="font-sans text-base font-black uppercase tracking-wider text-white mb-6">
                  {language === 'hi' ? "त्वरित सरकारी सब्सिडी दिशानिर्देश" : language === 'gu' ? "સરકારી સબસિડી વિગતવાર સૂચિ" : "Subsidies & Central Direct Support Guides"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.04] transition-all hover:bg-white/[0.04] hover:border-white/[0.08] flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-black tracking-widest text-[#B19470]">KCC Rate Benefits</span>
                      <h4 className="text-base font-black text-white mt-1.5">4% Crop Loan Subvention</h4>
                      <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed">
                        Prompt repayment of standard crop loans up to ₹3 Lakh receives an extra 3% interest relief incentive.
                      </p>
                    </div>
                    <button onClick={() => setCurrentTab("schemes")} className="mt-5 text-xs font-black uppercase tracking-wider text-emerald-400 hover:text-emerald-500 text-left cursor-pointer">
                      Know more →
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.04] transition-all hover:bg-white/[0.04] hover:border-white/[0.08] flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-black tracking-widest text-[#B19470]">Solar Pumps - PM-KUSUM</span>
                      <h4 className="text-base font-black text-white mt-1.5">Up to 60% Solar Subsidy</h4>
                      <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed">
                        Off-grid solar irrigation pump installation reduces fuel/diesel dependency. Administered via state power portal.
                      </p>
                    </div>
                    <button onClick={() => setCurrentTab("schemes")} className="mt-5 text-xs font-black uppercase tracking-wider text-emerald-400 hover:text-emerald-500 text-left cursor-pointer">
                      Know more →
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.04] transition-all hover:bg-white/[0.04] hover:border-white/[0.08] flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-black tracking-widest text-[#B19470]">Organic Certification</span>
                      <h4 className="text-base font-black text-white mt-1.5">PKVY Group Subsidies</h4>
                      <p className="text-xs text-zinc-400 mt-2.5 leading-relaxed">
                        Paramparagat Krishi Vikas Yojana provides ₹50,000 per hectare for clusters transitioning to toxin-free bio-farming.
                      </p>
                    </div>
                    <button onClick={() => setCurrentTab("schemes")} className="mt-5 text-xs font-black uppercase tracking-wider text-emerald-400 hover:text-emerald-500 text-left cursor-pointer">
                      Know more →
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* VIEW: CROP ADVISORY */}
          {currentTab === "crop-advisory" && (
            <div className="max-w-4xl mx-auto space-y-8 text-left">
              <div className="bg-zinc-950/40 border border-white/[0.06] backdrop-blur-3xl rounded-3xl p-6 sm:p-8 shadow-xl">
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex items-center justify-center shadow-md">
                    <Sprout className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black uppercase tracking-wider text-white">{t.cropTitle}</h2>
                    <p className="text-xs text-zinc-400 mt-1">
                      Intelligent crop recommendations formulated via localized soil dynamics and seasonal weather indexes.
                    </p>
                  </div>
                </div>

                <hr className="border-white/[0.06] my-6" />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Soil Select */}
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-300 block font-bold uppercase tracking-wider">
                      {t.soilTypeLabel}
                    </label>
                    <select 
                      value={soilType} 
                      onChange={(e) => setSoilType(e.target.value)}
                      className="w-full bg-black/40 border border-white/[0.06] text-white p-3.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors font-semibold cursor-pointer"
                    >
                      <option value="black">{t.blackSoil}</option>
                      <option value="sandy">{t.sandySoil}</option>
                      <option value="alluvial">{t.alluvialSoil}</option>
                      <option value="red">{t.redSoil}</option>
                      <option value="laterite">{t.lateriteSoil}</option>
                      <option value="clayey">{t.clayeySoil}</option>
                    </select>
                  </div>

                  {/* Season Select */}
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-300 block font-bold uppercase tracking-wider">
                      {t.seasonLabel}
                    </label>
                    <select 
                      value={soilSeason} 
                      onChange={(e) => setSoilSeason(e.target.value)}
                      className="w-full bg-black/40 border border-white/[0.06] text-white p-3.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors font-semibold cursor-pointer"
                    >
                      <option value="kharif">{t.kharif}</option>
                      <option value="rabi">{t.rabi}</option>
                      <option value="zaid">{t.zaid}</option>
                    </select>
                  </div>

                  {/* Water Availability Select */}
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-300 block font-bold uppercase tracking-wider">
                      {t.waterLabel}
                    </label>
                    <select 
                      value={waterAvailability} 
                      onChange={(e) => setWaterAvailability(e.target.value)}
                      className="w-full bg-black/40 border border-white/[0.06] text-white p-3.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors font-semibold cursor-pointer"
                    >
                      <option value="low">{t.waterLow}</option>
                      <option value="medium">{t.waterMedium}</option>
                      <option value="high">{t.waterHigh}</option>
                    </select>
                  </div>

                </div>

                <div className="mt-8">
                  <button 
                    onClick={calculateCropPlan}
                    disabled={cropLoading}
                    className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-800 text-black rounded-xl font-black uppercase tracking-wider text-xs flex items-center justify-center gap-2 duration-150 cursor-pointer disabled:opacity-50 shadow-lg shadow-emerald-500/10"
                  >
                    {cropLoading ? (
                      <RefreshCw className="w-5 h-5 animate-spin" />
                    ) : (
                      <Calculator className="w-5 h-5" />
                    )}
                    <span>{t.getRecommend}</span>
                  </button>
                </div>
              </div>

              {/* Advisory results response box */}
              {recommendation && (
                <div className="bg-zinc-950/40 border border-white/[0.06] backdrop-blur-3xl rounded-3xl p-6 sm:p-8 shadow-xl">
                  <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
                    <h3 className="font-sans text-xs font-black uppercase tracking-wider text-white">
                      {t.recommendationTitle}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white/[0.02] p-6 rounded-2xl border border-white/[0.04]">
                    
                    <div>
                      <span className="text-[10px] text-zinc-400 uppercase font-black tracking-widest block">{t.suggestedCrop}</span>
                      <p className="text-lg font-black text-emerald-400 mt-1 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" />
                        {recommendation.crop}
                      </p>
                    </div>

                    <div>
                      <span className="text-[10px] text-zinc-400 uppercase font-black tracking-widest block">{t.sowingSeason}</span>
                      <p className="text-sm font-bold text-white mt-2">{recommendation.sowingPeriod}</p>
                    </div>

                    <div className="sm:col-span-2 border-t border-white/[0.06] pt-4">
                      <span className="text-[10px] text-zinc-400 uppercase font-black tracking-widest block">{t.recommendedFertilizer}</span>
                      <p className="text-sm text-lime-400 font-bold mt-2 leading-relaxed">{recommendation.fertilizer}</p>
                    </div>

                    <div className="border-t border-white/[0.06] pt-4">
                      <span className="text-[10px] text-zinc-400 uppercase font-black tracking-widest block">{t.expectedYield}</span>
                      <p className="text-sm font-bold text-white mt-1.5">{recommendation.expectedYield}</p>
                    </div>

                    <div className="border-t border-white/[0.06] pt-4">
                      <span className="text-[10px] text-zinc-400 uppercase font-black tracking-widest block">{t.marketDemand}</span>
                      <p className="text-sm font-extrabold text-emerald-400 mt-1.5">{recommendation.marketDemand}</p>
                    </div>

                  </div>
                </div>
              )}

            </div>
          )}

          {/* VIEW: WEATHER FORECAST / DETAILS */}
          {currentTab === "weather" && (
            <div className="max-w-4xl mx-auto space-y-8 text-left">
              <div className="bg-zinc-950/40 border border-white/[0.06] backdrop-blur-3xl rounded-3xl p-6 sm:p-8 shadow-xl">
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl font-black uppercase tracking-wider text-white">{t.weatherTitle}</h2>
                    <p className="text-xs text-zinc-400 mt-1">
                      Daily meteorological advisories and micro-climate indicators for critical crop growth cycle planning.
                    </p>
                  </div>
                  
                  {/* Weather Search Form inline */}
                  <div className="flex w-full sm:w-auto gap-2">
                    <input 
                      type="text"
                      placeholder={t.citySearchPlaceholder}
                      value={weatherSearch}
                      onChange={(e) => setWeatherSearch(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && fetchWeather(weatherSearch)}
                      className="bg-black/40 border border-white/[0.06] rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-500 font-semibold focus:outline-none focus:border-emerald-400 w-full sm:w-60"
                    />
                    <button 
                      onClick={() => fetchWeather(weatherSearch)}
                      className="px-5 py-3 bg-emerald-500 hover:bg-emerald-600 text-black rounded-xl text-xs font-black uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer shadow-lg shadow-emerald-500/10"
                    >
                      {weatherLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : t.searchBtn}
                    </button>
                  </div>
                </div>

                <hr className="border-white/[0.06] mb-6" />

                {weatherData ? (
                  <div className="space-y-6">
                    
                    {/* Primary Widget */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-white/[0.02] p-6 rounded-2xl border border-white/[0.04] items-center">
                      <div className="md:col-span-5">
                        <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-black block">
                          Current Conditions in {weatherCityName}
                        </span>
                        
                        <div className="flex items-center gap-4 mt-2">
                          <CloudSun className="w-14 h-14 text-yellow-500 shrink-0" />
                          <div>
                            <p className="text-4xl font-sans font-black text-white">{weatherData.temperature}°C</p>
                            <p className="text-sm font-black uppercase text-emerald-400 mt-1">{weatherData.condition}</p>
                          </div>
                        </div>
                      </div>

                      {/* Side measurements */}
                      <div className="md:col-span-7 grid grid-cols-3 gap-4 border-t md:border-t-0 md:border-l border-white/[0.06] pt-4 md:pt-0 md:pl-6">
                        <div>
                          <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider block">{t.humidityLabel}</span>
                          <p className="text-xl font-black text-white mt-1">{weatherData.humidity}%</p>
                        </div>
                        <div>
                          <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider block">{t.rainProbLabel}</span>
                          <p className="text-xl font-black text-white mt-1">{weatherData.rainProbability}%</p>
                        </div>
                        <div>
                          <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider block">{t.windLabel}</span>
                          <p className="text-xl font-black text-white mt-1">{weatherData.windSpeed} km/h</p>
                        </div>
                      </div>
                    </div>

                    {/* Meteorological Warning Box */}
                    <div className="p-4 bg-emerald-500/5 border border-emerald-500/15 rounded-2xl flex items-start gap-3">
                      <Info className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {t.weatherWarning}
                      </p>
                    </div>

                    {/* Forecast week list */}
                    <div>
                      <h3 className="font-sans text-xs font-black uppercase tracking-wider text-white mb-4">
                        {t.weeklyForecast}
                      </h3>

                      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
                        {weatherData.forecast.map((fc, index) => (
                          <div key={index} className="bg-white/[0.01] hover:bg-white/[0.03] p-4 rounded-xl border border-white/[0.04] text-center transition-colors">
                            <span className="text-[10px] text-zinc-400 block font-bold uppercase tracking-wider">{fc.day}</span>
                            <CloudSun className="w-7 h-7 text-amber-500 mx-auto my-2" />
                            <p className="text-sm font-black text-white">{fc.temp}°C</p>
                            <span className="text-[9px] text-zinc-400 block mt-1 truncate">{fc.condition}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className="text-center py-12 text-zinc-400">
                    <RefreshCw className="w-10 h-10 animate-spin mx-auto text-emerald-500 mb-2" />
                    <p>Fetching satellite weather matrices...</p>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* VIEW: AI LEAF DISEASE LAB */}
          {currentTab === "disease-lab" && (
            <div className="max-w-4xl mx-auto space-y-8 text-left">
              <div className="bg-zinc-950/40 border border-white/[0.06] backdrop-blur-3xl rounded-3xl p-6 sm:p-8 shadow-xl">
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex items-center justify-center shadow-md">
                    <Camera className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black uppercase tracking-wider text-white">{t.diseaseTitle}</h2>
                    <p className="text-xs text-zinc-400 mt-1">
                      Diagnose potato, tomato, and corn diseases instantly via high-resolution Gemini leaf pathology scan rules.
                    </p>
                  </div>
                </div>

                <hr className="border-white/[0.06] my-6" />

                <p className="text-xs text-zinc-400 mb-6 leading-relaxed">
                  {t.diseaseIntro}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* Upload column */}
                  <div className="space-y-6">
                    
                    {/* Option 1: Choose sample leaf spec (Perfect for quick demo without camera) */}
                    <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04]">
                      <label className="text-xs text-white block mb-3 font-bold uppercase tracking-wider">
                        {t.selectSampleLabel}
                      </label>
                      <div className="space-y-2">
                        <button 
                          onClick={() => {
                            setSelectedSpecimen("tomato_early_blight");
                            setDiseaseInputFile(null); // Clear manual upload
                          }}
                          className={`w-full p-3 rounded-xl text-xs text-left transition-all border cursor-pointer font-bold ${
                            selectedSpecimen === "tomato_early_blight" && !diseaseInputFile
                              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/35 shadow-inner" 
                              : "bg-white/[0.01] text-zinc-400 border-white/[0.04] hover:text-white hover:bg-white/[0.03]"
                          }`}
                        >
                          🍃 {t.sampleTomatoBlight}
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedSpecimen("corn_rust");
                            setDiseaseInputFile(null);
                          }}
                          className={`w-full p-3 rounded-xl text-xs text-left transition-all border cursor-pointer font-bold ${
                            selectedSpecimen === "corn_rust" && !diseaseInputFile
                              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/35 shadow-inner" 
                              : "bg-white/[0.01] text-zinc-400 border-white/[0.04] hover:text-white hover:bg-white/[0.03]"
                          }`}
                        >
                          🌽 {t.sampleCornRust}
                        </button>
                        <button 
                          onClick={() => {
                            setSelectedSpecimen("healthy_leaf");
                            setDiseaseInputFile(null);
                          }}
                          className={`w-full p-3 rounded-xl text-xs text-left transition-all border cursor-pointer font-bold ${
                            selectedSpecimen === "healthy_leaf" && !diseaseInputFile
                              ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/35 shadow-inner" 
                              : "bg-white/[0.01] text-zinc-400 border-white/[0.04] hover:text-white hover:bg-white/[0.03]"
                          }`}
                        >
                          🌿 {t.sampleHealthy}
                        </button>
                      </div>
                    </div>

                    {/* Option 2: Upload picture */}
                    <div className="p-6 rounded-2xl bg-white/[0.01] border-dashed border-white/[0.12] text-center hover:bg-white/[0.02] hover:border-white/[0.2] transition-colors gap-3 justify-center">
                      <p className="text-xs text-zinc-400 mb-3 font-semibold uppercase tracking-wider">
                        {language === 'hi' ? "या अपने खेत की पत्ती का फोटो डालें:" : "Or upload custom picture from field:"}
                      </p>
                      
                      <div className="flex flex-col items-center justify-center">
                        <Upload className="w-8 h-8 text-emerald-500/40 mb-3" />
                        
                        <label className="cursor-pointer bg-white/[0.04] hover:bg-white/[0.08] text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl text-white transition-all border border-white/[0.08]">
                          {t.uploadBtn}
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handleLeafImageUpload}
                            className="hidden" 
                          />
                        </label>
                        
                        {diseaseInputFile && (
                          <span className="text-[10px] text-emerald-400 mt-3 block font-mono truncate max-w-xs font-bold">
                            ✓ Image ready for upload analysis
                          </span>
                        )}
                      </div>
                    </div>

                    <button 
                      onClick={handleAnalyzeDisease}
                      disabled={diseaseLoading}
                      className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-800 text-black rounded-xl font-black text-xs tracking-wider uppercase shadow duration-150 cursor-pointer disabled:opacity-50"
                    >
                      {diseaseLoading ? t.processing : t.analyzeBtn}
                    </button>
                  </div>

                  {/* Diagnostic assessment result panel */}
                  <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/[0.04] flex flex-col justify-between min-h-[340px]">
                    {diseaseLoading ? (
                      <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <RefreshCw className="w-10 h-10 text-emerald-400 animate-spin mb-3" />
                        <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider">{t.processing}</p>
                      </div>
                    ) : diseaseData ? (
                      <div className="space-y-4">
                        <div className="border-b border-white/[0.06] pb-3">
                          <span className="text-[9px] bg-emerald-500/15 text-emerald-400 font-extrabold px-3 py-1 rounded border border-emerald-500/25 uppercase tracking-widest inline-block">
                            {t.resultsTitle}
                          </span>
                          <h4 className="text-lg font-black text-white mt-3 leading-snug">{diseaseData.diseaseName}</h4>
                          <p className="text-xs text-amber-300 font-bold mt-1">{t.confidence}: {Math.round(diseaseData.confidence * 100)}%</p>
                        </div>

                        {/* Underlying causes list */}
                        <div>
                          <p className="text-xs font-black uppercase text-emerald-400 mb-1">{t.causes}</p>
                          <ul className="list-disc pl-4 space-y-1 text-xs text-zinc-300 leading-relaxed font-medium">
                            {diseaseData.causes.map((c, i) => <li key={i}>{c}</li>)}
                          </ul>
                        </div>

                        {/* Recommended treatment */}
                        <div>
                          <p className="text-xs font-black uppercase text-white mb-1">{t.treatment}</p>
                          <ul className="list-disc pl-4 space-y-1 text-xs text-rose-300 leading-relaxed font-bold">
                            {diseaseData.treatments ? diseaseData.treatments.map((t, i) => <li key={i}>{t}</li>) : <li>{diseaseData.treatment}</li>}
                          </ul>
                        </div>

                        {/* Organic Remedy option */}
                        {diseaseData.organicRemedies && diseaseData.organicRemedies.length > 0 && (
                          <div>
                            <p className="text-xs font-black uppercase text-amber-400 mb-1">{t.organicRemedy}</p>
                            <ul className="list-disc pl-4 space-y-1 text-xs text-amber-100 leading-relaxed">
                              {diseaseData.organicRemedies.map((tr, i) => <li key={i}>{tr}</li>)}
                            </ul>
                          </div>
                        )}

                        {/* Prevention */}
                        <div>
                          <p className="text-xs font-black uppercase text-zinc-400 mb-1">{t.prevention}</p>
                          <ul className="list-disc pl-4 space-y-1 text-xs text-zinc-400 leading-relaxed">
                            {diseaseData.prevention.map((p, i) => <li key={i}>{p}</li>)}
                          </ul>
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-white/[0.01] border border-white/[0.04] rounded-xl">
                        <ShieldCheck className="w-12 h-12 text-zinc-600 mb-3" />
                        <h4 className="text-sm font-black text-white mb-1">Tissue Scanner Idle</h4>
                        <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mt-1">
                          Choose an interactive specimen on the left pane or import a high-resolution snapshot to execute disease identification.
                        </p>
                      </div>
                    )}
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* VIEW: FARMERS MANDI MARKETPLACE */}
          {currentTab === "marketplace" && (
            <div className="max-w-5xl mx-auto space-y-8 text-left">
              
              {/* Segmented sub-tab controller */}
              <div className="bg-[#121812] border border-[#242D24] p-4 rounded-2xl flex flex-wrap gap-4 sm:gap-6 justify-between items-center">
                <div className="flex border-b border-[#242D24] gap-6">
                  <button 
                    onClick={() => setMarketSubView('listings')}
                    className={`pb-3 text-xs font-black uppercase tracking-wider relative transition-colors ${
                      marketSubView === 'listings' ? 'text-[#4ADE80]' : 'text-[#A0AFA0] hover:text-white'
                    }`}
                  >
                    🌽 {language === 'hi' ? "मंडी उत्पाद" : language === 'gu' ? "બજાર લિસ્ટિંગ" : "Raw Listings"}
                    {marketSubView === 'listings' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#4ADE80]" />}
                  </button>
                  <button 
                    onClick={() => setMarketSubView('pricing')}
                    className={`pb-3 text-xs font-black uppercase tracking-wider relative transition-colors ${
                      marketSubView === 'pricing' ? 'text-[#4ADE80]' : 'text-[#A0AFA0] hover:text-white'
                    }`}
                  >
                    📊 {language === 'hi' ? "एमएसपी रेट्स" : language === 'gu' ? "સરકારી ટેકાના ભાવ" : "Mandi MSP Index"}
                    {marketSubView === 'pricing' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#4ADE80]" />}
                  </button>
                  <button 
                    onClick={() => setMarketSubView('ledger')}
                    className={`pb-3 text-xs font-black uppercase tracking-wider relative transition-colors ${
                      marketSubView === 'ledger' ? 'text-[#4ADE80]' : 'text-[#A0AFA0] hover:text-white'
                    }`}
                  >
                    🤝 {language === 'hi' ? "सौदा पत्रक" : language === 'gu' ? "સીધા સોદા બુક" : "Negotiation Ledger"} ({offers.length})
                    {marketSubView === 'ledger' && <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#4ADE80]" />}
                  </button>
                </div>

                <div className="text-[10px] text-[#A0AFA0] bg-[#0A0D0A] px-3 py-1.5 rounded-xl border border-[#242D24] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  <span>Logged as: <strong className="text-white capitalize">{user.role}</strong></span>
                </div>
              </div>

              {/* VIEWPORTS BASED ON SUB-VIEW SELECTION */}
              {marketSubView === 'listings' ? (
                <div className="bg-[#121812] border border-[#242D24] rounded-3xl p-6 sm:p-8">
                  
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-2xl font-serif text-white">{t.marketTitle}</h2>
                      <p className="text-xs text-[#A0AFA0]">
                        {language === 'hi' 
                          ? "बिना किसी दलाली के सीधे खरीदारों को अनाज, बीज और उर्वरक बेचें। पारदर्शी और सुरक्षित व्यापार।"
                          : language === 'gu'
                          ? "કોઈ પણ દલાલી વગર સીધું જ પાક, બિયારણ કે ખાતર વેચો અને ખરીદો. સચોટ અને ૧૦૦% સલામત."
                          : "Advertise crops, fertilizers, seed batches and equipment. Trade transparently without middle agency commissions."}
                      </p>
                    </div>
                  </div>

                  {/* Category select filter tags & Search input */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#242D24]/60">
                    <div className="flex flex-wrap gap-2">
                      <button 
                        onClick={() => setMarketFilter("all")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                          marketFilter === 'all' ? 'bg-[#2D5A27] text-white border-[#2D5A27]' : 'bg-[#0A0D0A] text-[#A0AFA0] border-[#242D24] hover:text-white'
                        }`}
                      >
                        {t.allCategories}
                      </button>
                      <button 
                        onClick={() => setMarketFilter("crops")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                          marketFilter === 'crops' ? 'bg-[#2D5A27] text-white border-[#2D5A27]' : 'bg-[#0A0D0A] text-[#A0AFA0] border-[#242D24] hover:text-white'
                        }`}
                      >
                        🌽 Crops
                      </button>
                      <button 
                        onClick={() => setMarketFilter("seeds")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                          marketFilter === 'seeds' ? 'bg-[#2D5A27] text-white border-[#2D5A27]' : 'bg-[#0A0D0A] text-[#A0AFA0] border-[#242D24] hover:text-white'
                        }`}
                      >
                        🌱 Seeds
                      </button>
                      <button 
                        onClick={() => setMarketFilter("fertilizer")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                          marketFilter === 'fertilizer' ? 'bg-[#2D5A27] text-white border-[#2D5A27]' : 'bg-[#0A0D0A] text-[#A0AFA0] border-[#242D24] hover:text-white'
                        }`}
                      >
                        🧪 Fertilizer
                      </button>
                      <button 
                        onClick={() => setMarketFilter("machinery")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                          marketFilter === 'machinery' ? 'bg-[#2D5A27] text-white border-[#2D5A27]' : 'bg-[#0A0D0A] text-[#A0AFA0] border-[#242D24] hover:text-white'
                        }`}
                      >
                        🚜 Farm Equipment
                      </button>
                    </div>

                    {/* Interactive search bar input */}
                    <div className="relative max-w-xs w-full shrink-0">
                      <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#A0AFA0]" />
                      <input 
                        type="text"
                        placeholder="Search crops, town, seller's name..."
                        value={marketSearch}
                        onChange={(e) => setMarketSearch(e.target.value)}
                        className="w-full bg-[#0A0D0A] border border-[#242D24] text-white pl-9 pr-4 py-2 rounded-xl text-xs focus:outline-none focus:border-[#4ADE80]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left Column: Registering new items form */}
                    <div className="lg:col-span-5 bg-[#0A0D0A] p-6 rounded-2xl border border-[#242D24]">
                      <h3 className="font-serif text-base font-semibold text-white mb-4 flex items-center gap-2">
                        <Plus className="w-5 h-5 text-[#4ADE80]" />
                        {t.postAdTitle}
                      </h3>

                      {user.role !== 'farmer' ? (
                        <div className="p-4 bg-amber-950/20 text-[#B19470] border border-amber-800/20 rounded-2xl text-[11px] leading-relaxed">
                          ⚠️ <strong>Buyer Mode Active:</strong> Only registered farm producers can post wholesale crops. Please use the sidebar profile hover card to log in as a modern Farmer to publish new yields.
                        </div>
                      ) : (
                        <>
                          {adsSuccess && (
                            <div className="mb-4 p-3 bg-emerald-950/40 text-[#4ADE80] border border-emerald-800/40 rounded-xl text-xs font-semibold">
                              ✓ Listing posted successfully in live index array!
                            </div>
                          )}

                          <form onSubmit={handleAddMandiListing} className="space-y-4">
                            <div className="space-y-1">
                              <label className="text-[10px] text-[#A0AFA0] uppercase block font-bold">Listing Title</label>
                              <input 
                                type="text" 
                                placeholder="e.g. Certified Wheat Bags"
                                value={postTitle}
                                onChange={(e) => setPostTitle(e.target.value)}
                                className="w-full bg-[#121812] border border-[#242D24] text-white p-2.5 rounded-lg text-xs focus:outline-none focus:border-[#4ADE80]"
                                required
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <label className="text-[10px] text-[#A0AFA0] uppercase block font-bold">Category</label>
                                <select 
                                  value={postCategory} 
                                  onChange={(e) => setPostCategory(e.target.value)}
                                  className="w-full bg-[#121812] border border-[#242D24] text-white p-2.5 rounded-lg text-xs focus:outline-none focus:border-[#4ADE80]"
                                >
                                  <option value="crops">Crop Seeds</option>
                                  <option value="seeds">Sown Seeds</option>
                                  <option value="fertilizer">Fertilizers</option>
                                  <option value="machinery">Tractors/Tillage</option>
                                </select>
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] text-[#A0AFA0] uppercase block font-bold">Location</label>
                                <input 
                                  type="text"
                                  placeholder="Town, Region"
                                  value={postLocation}
                                  onChange={(e) => setPostLocation(e.target.value)}
                                  className="w-full bg-[#121812] border border-[#242D24] text-white p-2.5 rounded-lg text-xs focus:outline-none focus:border-[#4ADE80]"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div className="space-y-1">
                                <label className="text-[10px] text-[#A0AFA0] uppercase block font-bold">Wanted Price (₹)</label>
                                <input 
                                  type="number" 
                                  value={postPrice}
                                  onChange={(e) => setPostPrice(parseInt(e.target.value) || 0)}
                                  className="w-full bg-[#121812] border border-[#242D24] text-white p-2.5 rounded-lg text-xs focus:outline-none focus:border-[#4ADE80]"
                                  required
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] text-[#A0AFA0] uppercase block font-bold">Unit</label>
                                <input 
                                  type="text" 
                                  placeholder="e.g. Quintal, Bag"
                                  value={postUnit}
                                  onChange={(e) => setPostUnit(e.target.value)}
                                  className="w-full bg-[#121812] border border-[#242D24] text-white p-2.5 rounded-lg text-xs focus:outline-none focus:border-[#4ADE80]"
                                  required
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] text-[#A0AFA0] uppercase block font-bold">Your Name</label>
                              <input 
                                type="text" 
                                placeholder="Your Name"
                                value={postSellerName}
                                onChange={(e) => setPostSellerName(e.target.value)}
                                className="w-full bg-[#121812] border border-[#242D24] text-white p-2.5 rounded-lg text-xs focus:outline-none focus:border-[#4ADE80]"
                                required
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] text-[#A0AFA0] uppercase block font-bold">Mobile Phone No</label>
                              <input 
                                type="text" 
                                placeholder="Contact details"
                                value={postSellerPhone}
                                onChange={(e) => setPostSellerPhone(e.target.value)}
                                className="w-full bg-[#121812] border border-[#242D24] text-white p-2.5 rounded-lg text-xs focus:outline-none focus:border-[#4ADE80]"
                                required
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-[10px] text-[#A0AFA0] uppercase block font-bold">Description</label>
                              <textarea 
                                rows={3} 
                                placeholder="Details about seed quality or organic certificates..."
                                value={postDescription}
                                onChange={(e) => setPostDescription(e.target.value)}
                                className="w-full bg-[#121812] border border-[#242D24] text-white p-2 text-xs focus:outline-none focus:border-[#4ADE80] resize-none"
                              />
                            </div>

                            <button 
                              type="submit"
                              className="w-full py-2.5 bg-[#2D5A27] hover:bg-[#386b32] text-white rounded-xl text-xs font-bold uppercase transition-colors"
                            >
                              {t.submitListing}
                            </button>
                          </form>
                        </>
                      )}
                    </div>

                    {/* Right Column: Listing cards grid */}
                    <div className="lg:col-span-7 space-y-4">
                      <h3 className="font-serif text-base font-semibold text-white mb-2">
                        {t.productsHeader} ({filteredMarketplace.length})
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {filteredMarketplace.map((product) => (
                          <div key={product.id} className="bg-[#0A0D0A] border border-[#242D24] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#2D5A27]/40 transition-all duration-150">
                            <div className="p-4 space-y-3">
                              <div className="flex justify-between items-start">
                                <span className="text-[9px] bg-[#1A241A] text-[#4ADE80] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">
                                  {product.category}
                                </span>
                                <span className="text-xs text-amber-500 font-extrabold">
                                  ₹{product.price} / <span className="text-[10px] font-normal text-[#A0AFA0]">{product.unit}</span>
                                </span>
                              </div>

                              <div className="text-left">
                                <h4 className="text-sm font-bold text-white leading-snug truncate">{product.title}</h4>
                                <p className="text-[11px] text-[#A0AFA0] mt-1.5 leading-relaxed line-clamp-3">
                                  {product.description}
                                </p>
                              </div>
                            </div>

                            <div className="p-4 bg-[#121812] border-t border-[#242D24] flex items-center justify-between text-left">
                              <div>
                                <p className="text-[10px] text-white font-bold">{product.sellerName}</p>
                                <span className="text-[10px] text-[#A0AFA0] truncate block max-w-[100px]">{product.location}</span>
                              </div>

                              {/* Clickable Action button: Calls direct modal if Buyer, or phone link if Seller */}
                              {user.role === 'buyer' ? (
                                <button
                                  onClick={() => {
                                    setNegotiatingProduct(product);
                                    setOfferPrice(product.price);
                                    setOfferQty(10);
                                    setOfferMessage(`Namaskar, I am interested in negotiating ${product.title}. I can clearUPI immediately on logistics confirmation.`);
                                  }}
                                  className="px-3 py-1.5 bg-[#4ADE80] text-black hover:bg-[#60f3a4] rounded-lg text-[10px] font-black flex items-center gap-1 transition-colors"
                                >
                                  <MessagesSquare className="w-3.5 h-3.5" />
                                  <span>Make Offer</span>
                                </button>
                              ) : (
                                <a 
                                  href={`tel:${product.sellerPhone}`}
                                  className="px-3 py-1.5 bg-[#2D5A27] hover:bg-[#386b32] text-white rounded-lg text-[10px] font-bold flex items-center gap-1 transition-colors"
                                >
                                  <Phone className="w-3 navTab-icon" />
                                  <span>{t.contactSeller}</span>
                                </a>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>

                  </div>

                </div>
              ) : (
                /* PRICING AND NEGOTIATOR LEDGER VIEWPORTS (reusable modular layout) */
                <MarketplacePricing 
                  user={user} 
                  language={language} 
                  offers={offers} 
                  onAcceptOffer={handleAcceptOffer} 
                  onDeclineOffer={handleDeclineOffer} 
                  onAddOffer={handleAddOffer} 
                />
              )}

              {/* CONTRACT OFFER NEGOTIATOR MODAL POPUP FOR BUYERS */}
              {negotiatingProduct && (
                <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-4">
                  <div className="bg-[#121812] border border-[#2D5A27]/30 max-w-sm w-full p-6 rounded-3xl text-left space-y-4 shadow-2xl relative">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#4ADE80] bg-[#1A241A] px-2.5 py-1 rounded">
                        Mandi Bargaining Portal
                      </span>
                      <h3 className="font-serif text-base font-bold text-white mt-3 leading-snug">
                        {negotiatingProduct.title}
                      </h3>
                      <p className="text-[10px] text-[#A0AFA0] mt-1">
                        Seller's asking rate: <strong className="text-white">₹{negotiatingProduct.price} / {negotiatingProduct.unit}</strong>
                      </p>
                    </div>

                    <form onSubmit={submitNegotiation} className="space-y-4 text-xs">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] text-[#A0AFA0] uppercase font-bold block">Proposed Price (₹)</label>
                          <input 
                            type="number"
                            value={offerPrice}
                            onChange={(e) => setOfferPrice(parseInt(e.target.value) || 0)}
                            className="w-full bg-[#0A0D0A] border border-[#242D24] text-white p-2.5 rounded-xl focus:outline-none focus:border-[#4ADE80]"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-[#A0AFA0] uppercase font-bold block">Requested Qty ({negotiatingProduct.unit})</label>
                          <input 
                            type="number"
                            value={offerQty}
                            onChange={(e) => setOfferQty(parseInt(e.target.value) || 0)}
                            className="w-full bg-[#0A0D0A] border border-[#242D24] text-white p-2.5 rounded-xl focus:outline-none focus:border-[#4ADE80]"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-[#A0AFA0] uppercase font-bold block">Add Logistics / Clearance Note</label>
                        <textarea
                          rows={3}
                          value={offerMessage}
                          onChange={(e) => setOfferMessage(e.target.value)}
                          placeholder="Write direct messaging options here..."
                          className="w-full bg-[#0A0D0A] border border-[#242D24] text-white p-2.5 rounded-xl focus:outline-none focus:border-[#4ADE80] resize-none"
                        />
                      </div>

                      <div className="flex gap-2.5 pt-2">
                        <button
                          type="submit"
                          className="flex-1 py-2.5 bg-[#2D5A27] hover:bg-[#386b32] text-white font-bold rounded-xl transition-colors uppercase tracking-wider text-[10px]"
                        >
                          Submit Offer
                        </button>
                        <button
                          type="button"
                          onClick={() => setNegotiatingProduct(null)}
                          className="px-4 py-2.5 bg-[#0A0D0A] border border-[#242D24] text-[#A0AFA0] hover:text-white rounded-xl transition-colors font-bold text-[10px]"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* VIEW: INDIAN STATE SUBSIDY PLANS */}
          {currentTab === "schemes" && (
            <div className="max-w-4xl mx-auto space-y-8 text-left">
              <div className="bg-[#121812] border border-[#242D24] rounded-3xl p-6 sm:p-8">
                
                <div className="flex items-center gap-2 mb-6">
                  <Layers className="w-5 h-5 text-[#B19470]" />
                  <h2 className="text-2xl font-serif text-white">
                    {t.schemesHeader}
                  </h2>
                </div>

                <hr className="border-[#242D24] mb-8" />

                <div className="space-y-6">
                  
                  {/* Scheme 1 */}
                  <div className="p-6 bg-[#0A0D0A] rounded-2xl border border-[#242D24]">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
                      <h3 className="font-serif text-base font-bold text-white">{t.pmKisanTitle}</h3>
                      <span className="text-[10px] bg-emerald-950/40 text-[#4ADE80] font-extrabold px-3 py-1 rounded-full border border-emerald-800/20">
                        100% Central Subsidized
                      </span>
                    </div>
                    
                    <div className="space-y-3 text-xs leading-relaxed">
                      <p><strong className="text-white">Subsidic Benefits:</strong> {t.pmKisanBenefit}</p>
                      <p><strong className="text-white">Who can Apply:</strong> {t.pmKisanEligibility}</p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#242D24] flex items-center justify-between">
                      <span className="text-[10px] text-[#A0AFA0] italic">{t.applyInstruction}</span>
                      <a 
                        href="https://pmkisan.gov.in" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="px-4 py-2 bg-[#2D5A27] hover:bg-[#386b32] text-white rounded-xl text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{t.pmKisanLink}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Scheme 2 */}
                  <div className="p-6 bg-[#0A0D0A] rounded-2xl border border-[#242D24]">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
                      <h3 className="font-serif text-base font-bold text-white">{t.pmFbyTitle}</h3>
                      <span className="text-[10px] bg-emerald-950/40 text-[#4ADE80] font-extrabold px-3 py-1 rounded-full border border-emerald-800/20">
                        State-supported Insurance
                      </span>
                    </div>

                    <div className="space-y-3 text-xs leading-relaxed">
                      <p><strong className="text-white">Insurance Terms:</strong> {t.pmFbyBenefit}</p>
                      <p><strong className="text-white">Who can Apply:</strong> {t.pmFbyEligibility}</p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#242D24] flex items-center justify-between">
                      <span className="text-[10px] text-[#A0AFA0] italic">{t.applyInstruction}</span>
                      <a 
                        href="https://pmfby.gov.in" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="px-4 py-2 bg-[#2D5A27] hover:bg-[#386b32] text-white rounded-xl text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{t.pmFbyLink}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Scheme 3 */}
                  <div className="p-6 bg-[#0A0D0A] rounded-2xl border border-[#242D24]">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
                      <h3 className="font-serif text-base font-bold text-white">{t.subsidyTitle}</h3>
                      <span className="text-[10px] bg-[#1A241A] text-[#4ADE80] font-extrabold px-3 py-1 rounded-full border border-[#2D5A27]/20 border-emerald-800/20">
                        Equipment Subsidy
                      </span>
                    </div>

                    <div className="space-y-3 text-xs leading-relaxed">
                      <p><strong className="text-white">Benefits:</strong> {t.subsidyBenefit}</p>
                      <p><strong className="text-white">Who can Apply:</strong> {t.subsidyEligibility}</p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#242D24] flex items-center justify-between">
                      <span className="text-[10px] text-[#A0AFA0] italic">{t.applyInstruction}</span>
                      <a 
                        href="https://agricoop.nic.in" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="px-4 py-2 bg-[#2D5A27] hover:bg-[#386b32] text-white rounded-xl text-xs font-bold transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>Visit AgriMinistry India</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* VIEW: CHAT COMPANION */}
          {currentTab === "bot-chat" && (
            <div className="max-w-4xl mx-auto space-y-8 text-left">
              <div className="bg-[#121812] border border-[#242D24] rounded-3xl p-6 sm:p-8 flex flex-col h-[600px] justify-between">
                
                <div>
                  <div className="flex items-center gap-2 pb-4 border-b border-[#242D24]">
                    <Bot className="text-[#4ADE80] w-6 h-6 shrink-0" />
                    <div>
                      <h3 className="font-serif text-lg text-white font-bold">{t.botHeader}</h3>
                      <p className="text-[11px] text-[#A0AFA0] leading-snug">{t.botIntro}</p>
                    </div>
                  </div>
                </div>

                {/* Messages scroll box */}
                <div className="flex-1 overflow-y-auto space-y-4 my-6 pr-2">
                  {chatMessages.map((msg, idx) => (
                    <div 
                      key={idx}
                      className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`p-4 rounded-2xl text-xs inline-block max-w-xl leading-relaxed ${
                        msg.sender === 'user' 
                          ? 'bg-[#2D5A27] text-white rounded-tr-none' 
                          : 'bg-[#0A0D0A] text-[#E0E7E0] border border-[#242D24] rounded-tl-none'
                      }`}>
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-[#A0AFA0] mt-1 block px-2">{msg.time}</span>
                    </div>
                  ))}

                  {chatLoading && (
                    <div className="flex items-center gap-2 text-xs text-[#A0AFA0]">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#4ADE80]" />
                      <span>KisanSeva AI is consulting agronomy guidelines database...</span>
                    </div>
                  )}
                </div>

                {/* Inline Hint prompts */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-[10px] text-[#A0AFA0] self-center">Try asking:</span>
                  <button 
                    onClick={() => setChatInput("Why are my tomato leaves turning yellow with dark rims?")}
                    className="bg-[#0A0D0A] hover:bg-[#1A241A] border border-[#242D24] px-3 py-1 rounded-full text-[10px] transition-colors text-[#A0AFA0]"
                  >
                    Tomato yellow leaves diagnosis
                  </button>
                  <button 
                    onClick={() => setChatInput("How much nitrogen fertilizer urea is optimal for cotton soil?")}
                    className="bg-[#0A0D0A] hover:bg-[#1A241A] border border-[#242D24] px-3 py-1 rounded-full text-[10px] transition-colors text-[#A0AFA0]"
                  >
                    NPK ratios
                  </button>
                  <button 
                    onClick={() => setChatInput(language === 'hi' ? "मौसम अनुसार धान कब लगानी चाहिए?" : "When is basmati paddy sowing done in Punjab?")}
                    className="bg-[#0A0D0A] hover:bg-[#1A241A] border border-[#242D24] px-3 py-1 rounded-full text-[10px] transition-colors text-[#A0AFA0]"
                  >
                    🌾 Paddy timing
                  </button>
                </div>

                {/* Input block */}
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder={t.botPlaceholder}
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
                    className="flex-1 bg-[#0A0D0A] border border-[#242D24] text-white px-4 py-3 rounded-xl text-xs sm:text-sm placeholder-neutral-500 focus:outline-none focus:border-[#4ADE80]"
                  />
                  
                  <button 
                    onClick={handleSendChatMessage}
                    className="px-5 bg-[#2D5A27] hover:bg-[#386b32] text-white rounded-xl flex items-center justify-center transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* VIEW: HELP CENTER & CUSTOMER SUPPORT */}
          {currentTab === "support" && (
            <div className="max-w-5xl mx-auto space-y-8 text-left">
              <CustomerSupport user={user} language={language} />
            </div>
          )}

        </div>

        {/* BOTTOM REAL-TIME TICKER BANNER */}
        <footer className="h-10 bg-[#121812] border-t border-[#242D24] flex items-center px-4 sm:px-8 overflow-hidden whitespace-nowrap text-left shrink-0">
          <div className="flex items-center gap-2 w-full">
            <span className="text-[9px] bg-[#2D5A27] text-white px-2 py-0.5 rounded uppercase font-bold tracking-wider shrink-0">
              Live Mandi Updates
            </span>
            <div className="flex gap-8 text-[11px] text-[#A0AFA0] animate-pulse overflow-hidden">
              <span>Punjab: Basmati Paddy ₹3,850/Qtl <span className="text-[#4ADE80] font-bold">▲</span></span>
              <span>Gujarat: Sown Seeds ₹180/kg <span className="text-[#4ADE80] font-bold">▲</span></span>
              <span>Indore: Soybean ₹4,650/Qtl <span className="text-[#4ADE80] font-bold">▲</span></span>
              <span>Nashik: Onion ₹1,820/Qtl <span className="text-rose-500 font-bold">▼</span></span>
              <span>Bhopal: Mustard seeds ₹5,410/Qtl <span className="text-[#4ADE80] font-bold">▲</span></span>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}
