import { useState, useRef, useEffect, FormEvent } from "react";
import { 
  HelpCircle, 
  Plus, 
  Send, 
  Clock, 
  CheckCircle2, 
  Phone, 
  Mail, 
  MessageSquare, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  Sparkles,
  UserCheck,
  LifeBuoy
} from "lucide-react";
import { SupportTicket, User } from "../types";

interface CustomerSupportProps {
  user: User;
  language: 'en' | 'hi' | 'gu';
}

const FAQS = [
  {
    category: "mandi",
    q: {
      en: "Are there any broker fees or listing charges in KisanSeva?",
      hi: "क्या किसानसेवा में कोई दलाली या लिस्टिंग शुल्क लिया जाता है?",
      gu: "શું કિસાનસેવા એપ્લિકેશનમાં જાહેરાત મૂકવા માટે કોઈ કમિશન કે ચાર્જ લાગે છે?"
    },
    a: {
      en: "No. KisanSeva Mandi is 100% free and peer-to-peer. Farmers sell crops, seeds, or organic composts directly to buyers without intermediaries to guarantee they keep 100% of their profits.",
      hi: "नहीं। किसानसेवा मंडी 100% मुफ्त और पारदर्शी है। किसान बिचौलियों के बिना सीधे खरीदारों को फसल, बीज या जैविक खाद बेचते हैं ताकि उन्हें पूरा मुनाफा मिल सके।",
      gu: "ના, કિસાનસેવા મંડી ૧૦૦% મફત અને પારદર્શક છે. કોઈ પણ દલાલ કે કમિશન વગર ખેડૂતો સીધો જ સંપર્ક કરી ખરીદદારોને પાક વેચી શકે છે."
    }
  },
  {
    category: "iot",
    q: {
      en: "How does the IoT Soil Sensor moisture telemetry connect?",
      hi: "IoT मृदा सेन्सर नमी टेलीमेट्री वास्तव में कैसे काम करती है?",
      gu: "જમીન ભેજ પ્રણાલી (IoT સેન્સર ટેલિમેટ્રી) કઈ રીતે કનેક્ટ થાય છે?"
    },
    a: {
      en: "Your farm is mapped to an authorized node (e.g., #K7-MandiGlow). Ground probes sync soil humidity, nitrogen, and N-P-K nutrient values every few minutes. You can manually override irrigation water pumps from this panel.",
      hi: "आपके खेत को एक अधिकृत नोड (जैसे #K7-MandiGlow) से मैप किया जाता है। ग्राउंड प्रोब हर कुछ मिनटों में मिट्टी की नमी और पोषक तत्वों (N-P-K) को सिंक करते हैं। आप सीधे इसी पैनल से सिंचाई पंप बढ़ा सकते हैं।",
      gu: "તમારા ખેતરને રજિસ્ટર્ડ સેન્સર ઉપકરણ (#K7) સાથે લિંક કરવામાં આવે છે. સેન્સર દર થોડી મિનિટોએ હવામાંથી અને જમીનમાંથી ભેજ અને ખાતરનું પ્રમાણ માપે છે અને તમે ગમે ત્યાંથી પિયત ચાલુ-બંધ કરી શકો છો."
    }
  },
  {
    category: "payment",
    q: {
      en: "How do buyers securely pay sellers on this direct marketplace?",
      hi: "खरीदार इस प्रत्यक्ष बाजार में विक्रेताओं को सुरक्षित भुगतान कैसे करते हैं?",
      gu: "ખરીદદાર અને ખેડૂત વચ્ચે પૈસાની ચુકવણી કઈ રીતે થાય છે?"
    },
    a: {
      en: "Buyers browse our verified products, initiate pricing offers, and directly contact sellers via phone or instant message. We recommend secure regional bank transfers or UPI, inspecting moisture content before completing delivery.",
      hi: "खरीदार सत्यापित उत्पादों को देखते हैं, अपनी कीमत का ऑफर देते हैं, और फोन या मैसेज द्वारा विक्रेताओं से संपर्क करते हैं। हम यूपीआई (UPI) या सीधे बैंक ट्रांसफर की सलाह देते हैं।",
      gu: "ખરીદદારો તમારી જાહેરાતો જોઈ ફોન દ્વારા કિંમત નક્કી કરે છે. અમે સલામત બેંક ટ્રાન્સફર અથવા યુપીઆઈ (UPI) પદ્ધતિ અપનાવવાની અને માલ જોઈને જ ચુકવણી કરવાની ભલામણ કરીએ છીએ."
    }
  },
  {
    category: "advisory",
    q: {
      en: "What should I do if the AI Pathologist leaf camera scanner fails?",
      hi: "यदि एआई पत्ता रोग स्कैनर कैमरे से फोटो नहीं ले पाता है, तो क्या करें?",
      gu: "જો એઆઈ પર્ણ કેમેરા કામ ન કરે તો કઈ રીતે રોગ નિદાન ટ્રેક કરવો?"
    },
    a: {
      en: "Ensure you have given storage/camera permissions in your browser. Alternatively, tap one of our pre-loaded leaf specimens (Tomato Early Blight or Corn Rust) on the left side to instantly test how Gemini formulates the pathology treatment plan.",
      hi: "सुनिश्चित करें कि आपने अपने ब्राउज़र में कैमरा अनुमति दी है। अथवा, हमारी गैलरी से किसी प्री-लोडेड पत्ते के नमूने (जैसे टमाटर झुलसा रोग या मक्के का जंग) पर क्लिक करके देखें कि जैमिनी एआई त्वरित इलाज कैसे सुझाता है।",
      gu: "તમારા ફોનમાં કેમેરા પરમિશન આપો. અથવા ટેસ્ટિંગ માટે સ્ક્રીન પર આપેલા કોઈ પણ નમૂનાના પાંદડા (ટામેટાનો રોગ) ને ટચ કરી સેકન્ડોમાં એઆઈ ઉપચાર ચાર્ટ ચેક કરી શકો છો."
    }
  }
];

export default function CustomerSupport({ user, language }: CustomerSupportProps) {
  // Mock support tickets starting with one sample
  const [tickets, setTickets] = useState<SupportTicket[]>([
    {
      id: "t-1004",
      subject: "IoT Telemetry Node Sync Failure in Zone-D",
      category: "iot",
      description: "My ground probe moisture readings have been stuck at 24% for the last 6 hours. I checked the solar battery but it seems to have a red flash light.",
      status: "pending",
      createdAt: "2026-05-21 16:30",
      replies: [
        {
          sender: "agent",
          text: "Namaskar Pratap ji. This red flash indication on Node-#K7 normally means terminal signal interference or dusty solar casing. Please wipe the cell cover or restart the node trigger button. I am monitoring your zone grid.",
          createdAt: "2026-05-21 17:15"
        }
      ]
    }
  ]);

  const [activeTicketId, setActiveTicketId] = useState<string | null>("t-1004");
  
  // Submit new ticket form states
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState<SupportTicket['category']>("general");
  const [description, setDescription] = useState("");
  const [isFiling, setIsFiling] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  // Ticket reply states
  const [chatReplyText, setChatReplyText] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  // FAQ Expand states
  const [expandedFaqIdx, setExpandedFaqIdx] = useState<number | null>(null);
  
  // FAQ Search
  const [faqSearch, setFaqSearch] = useState("");

  const t = {
    en: {
      supportTitle: "KisanSeva Smart Support & FAQ Desk",
      supportSub: "File tickets, discuss IoT probe setups, or connect with agronomists instantly.",
      ticketHeading: "Your Active Support Tickets",
      newTicketBtn: "Create Support Case",
      faqHeading: "Farmer FAQ Knowledge Base",
      faqSearchPlace: "Search FAQs (e.g., solar, broker, NPK)...",
      hotline: "Direct Tele-Asst. Hotline",
      hotlineDesc: "National Kisan Centre Toll-Free (English, Hindi, regional)",
      hotlineNum: "1800-180-1551",
      emailAgent: "Email Agri-Board",
      emailAgentBtn: "support@kisanseva.gov.in",
      categoryTitle: "Select Trouble Category",
      subjectLabel: "Case Subject Summary",
      descLabel: "Detailed description of query or sensor fault",
      btnSubmit: "Register Support Ticket",
      btnBack: "Minimize Form",
      ticketDetails: "Ticket Narrative & Live Support Chat",
      replyPlace: "Type your query update here to the on-duty support operator...",
      btnSend: "Send Query Update",
      ticketPending: "Status: Under Technical Review",
      ticketSolved: "Status: Resolved & Closed",
      noTickets: "You do not have any registered support cases. Create one above to talk to a regional tech agent."
    },
    hi: {
      supportTitle: "किसानसेवा हेल्पडेस्क और एफएक्यू हब",
      supportSub: "टोकन दर्ज करें, IoT समस्याओं का समाधान पाएं या कृषि वैज्ञानिकों से सलाह लें।",
      ticketHeading: "आपके सक्रिय सहायता टिकट (टोकन)",
      newTicketBtn: "नया सहायता टोकन बनाएं",
      faqHeading: "आमतौर पर पूछे जाने वाले कृषि प्रश्न (FAQ)",
      faqSearchPlace: "प्रश्न खोजें (उदा: सोलर, दलाल, यूरिया)...",
      hotline: "टोल-फ्री किसान सहायता",
      hotlineDesc: "राष्ट्रीय किसान सहायता केंद्र (सुबह 6 से रात 10)",
      hotlineNum: "1800-180-1551",
      emailAgent: "विभाग को ईमेल करें",
      emailAgentBtn: "support@kisanseva.gov.in",
      categoryTitle: "परेशानी की श्रेणी का चयन करें",
      subjectLabel: "विषय (हेडिंग)",
      descLabel: "समस्या का विस्तृत विवरण",
      btnSubmit: "टिकट पंजीकृत करें",
      btnBack: "वापस जाएं",
      ticketDetails: "टिकट इतिहास एवं त्वरित चैट प्रणाली",
      replyPlace: "ड्यूटी पर मौजूद सेवा कर्मी को अपनी समस्या का नया अपडेट भेजें...",
      btnSend: "मैसेज भेजें",
      ticketPending: "स्थिति: तकनीकी समीक्षा जारी",
      ticketSolved: "स्थिति: हल किया गया और बंद",
      noTickets: "आपका कोई सहायता टिकट पंजीकृत नहीं है। सहायता पाने के लिए ऊपर नया टोकन बनाएं।"
    },
    gu: {
      supportTitle: "કિસાનસેવા સહાયતા કેન્દ્ર અને પ્રશ્નોત્તરી",
      supportSub: "સેન્સર ખામી, ચુકવણી કે પાક સંબંધિત ઓનલાઈન ફરિયાદ નોંધો.",
      ticketHeading: "તમારા સક્રિય મદદ ટોકન લિસ્ટ",
      newTicketBtn: "નવી ફરિયાદ નોંધો (ટોકન)",
      faqHeading: "ખેડૂતો દ્વારા વારંવાર પુછાતા પ્રશ્નો (FAQ)",
      faqSearchPlace: "પ્રશ્નો શોધો (દા.ત. સોલર, નુકસાની, પિયત)...",
      hotline: "ટોલ-ફ્રી ફોન સહાયતા",
      hotlineDesc: "રાષ્ટ્રીય કિસાન હેલ્પ સેન્ટર (મફત સહાય ફોન)",
      hotlineNum: "1800-180-1551",
      emailAgent: "ઇમેઇલ દ્વારા પૂછપરછ",
      emailAgentBtn: "support@kisanseva.gov.in",
      categoryTitle: "ફરિયાદનો મુખ્ય વિભાગ",
      subjectLabel: "વિષય શીર્ષક (શોર્ટ ટાઇટલ)",
      descLabel: "તમારી ફરિયાદ કે સેન્સર ભૂલની સંપૂણ વિગત",
      btnSubmit: "વહીવટી ટોકન જનરેટ કરો",
      btnBack: "પાછા જાઓ",
      ticketDetails: "ટોકન વિગત અને લાઈવ સહાયક ચેટ",
      replyPlace: "અહીં સમસ્યા પત્રક વધારાની વિગતો લખો...",
      btnSend: "મેસેજ મોકલો",
      ticketPending: "સ્થિતિ: ચકાસણી ટ્રેકિંગ ચાલુ",
      ticketSolved: "સ્થિતિ: સમસ્યાનું નિવારણ થઈ ગયું છે",
      noTickets: "હાલમાં તમારી કોઈ ફરિયાદ નોંધાયેલ નથી. મદદ માટે નવો ફરિયાદ પત્ર બનાવો."
    }
  }[language] || {
    supportTitle: "KisanSeva Smart Support & FAQ Desk",
    supportSub: "File tickets, discuss IoT probe setups, or connect with agronomists instantly.",
    ticketHeading: "Your Active Support Tickets",
    newTicketBtn: "Create Support Case",
    faqHeading: "Farmer FAQ Knowledge Base",
    faqSearchPlace: "Search FAQs (e.g., solar, broker, NPK)...",
    hotline: "Direct Tele-Asst. Hotline",
    hotlineDesc: "National Kisan Centre Toll-Free (English, Hindi, regional)",
    hotlineNum: "1800-180-1551",
    emailAgent: "Email Agri-Board",
    emailAgentBtn: "support@kisanseva.gov.in",
    categoryTitle: "Select Trouble Category",
    subjectLabel: "Case Subject Summary",
    descLabel: "Detailed description of query or sensor fault",
    btnSubmit: "Register Support Ticket",
    btnBack: "Minimize Form",
    ticketDetails: "Ticket Narrative & Live Support Chat",
    replyPlace: "Type your query update here to the on-duty support operator...",
    btnSend: "Send Query Update",
    btnBackText: "Back",
    ticketPending: "Status: Under Technical Review",
    ticketSolved: "Status: Resolved & Closed",
    noTickets: "You do not have any registered support cases. Create one above to talk to a regional tech agent."
  };

  const handleCreateTicket = (e: FormEvent) => {
    e.preventDefault();
    if (!subject || !description) return;

    const newTicket: SupportTicket = {
      id: "t-" + Math.floor(1000 + Math.random() * 9000),
      subject,
      category,
      description,
      status: "pending",
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      replies: [
        {
          sender: "agent",
          text: `Namaskar ${user.name || 'Farmer'}. We have successfully opened Case ID under slot [${category.toUpperCase()}]. A systems support executive is reviewing your account profile and regional telemetry now. Please expect a reply here shortly!`,
          createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16)
        }
      ]
    };

    setTickets([newTicket, ...tickets]);
    setActiveTicketId(newTicket.id);
    setSubject("");
    setDescription("");
    setIsFiling(false);
    setSuccessMsg("✓ Ticket submitted to KisanSeva state desk successfully!");
    setTimeout(() => setSuccessMsg(""), 4000);
  };

  const handleSendReply = () => {
    if (!chatReplyText.trim() || !activeTicketId) return;

    const updatedTickets = tickets.map(t => {
      if (t.id === activeTicketId) {
        return {
          ...t,
          replies: [
            ...t.replies,
            {
              sender: "user" as const,
              text: chatReplyText,
              createdAt: "Now"
            }
          ]
        };
      }
      return t;
    });

    setTickets(updatedTickets);
    setChatReplyText("");
    setChatLoading(true);

    const activeCat = tickets.find(t => t.id === activeTicketId)?.category || "general";

    // Simulate reactive responses based on Trouble categories!
    setTimeout(() => {
      const getSimulatedAgentReply = (cat: string) => {
        switch (cat) {
          case "iot":
            return `Thank you for the update. We completed a remote calibration ping on your moisture probe node (ID #K7). It seems there was a transient packet sync timeout due to local power saving. The current readings are refreshed and moisture shows exactly 24.1%. Let me know if you can see this updated in your Zone A controller loop!`;
          case "payment":
            return `Noted. In KisanSeva direct mandi marketplace, payments are processed directly buyer-to-farmer. When sending a Direct Offer, make sure to agree on banking methods. We recorded this transaction on your invoice ledger. Let us know if you have matching receipts.`;
          case "mandi":
            return `Understood. Listings undergo rapid safety scans before showing up in surrounding buyers' feed logs. Ensure you specified a real contact number (+91) so purchasers can directly hit 'Contact Seller' to ring you or submit bulk negotiations.`;
          case "advisory":
            return `We consulted our agronomist database. Early blight on Solanaceae crops usually requires organic neem sprays or soil solarization if spores persist in active monsoons. I suggest taking a closer leaf photo under bright sun and repeating the AI scan.`;
          default:
            return "Ji Sardar Sahib. Your note has been registered. We are looking into this and will verify with our state supervisor. Rest assured, your account dashboard is actively synchronized.";
        }
      };

      setTickets(prevTickets => 
        prevTickets.map(t => {
          if (t.id === activeTicketId) {
            return {
              ...t,
              replies: [
                ...t.replies,
                {
                  sender: "agent" as const,
                  text: getSimulatedAgentReply(activeCat),
                  createdAt: "1m ago"
                }
              ]
            };
          }
          return t;
        })
      );
      setChatLoading(false);
    }, 1500);
  };

  const filteredFaqs = FAQS.filter(f => {
    const qText = f.q[language] || f.q['en'];
    const aText = f.a[language] || f.a['en'];
    return qText.toLowerCase().includes(faqSearch.toLowerCase()) || 
           aText.toLowerCase().includes(faqSearch.toLowerCase());
  });

  const curTicket = tickets.find(t => t.id === activeTicketId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
      
      {/* Dynamic Left Area: Tickets listing or Filing Form (7 Cols on LG) */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Support Header Badge Block */}
        <div className="bg-[#121812] border border-[#242D24] rounded-3xl p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] bg-[#2D5A27]/40 text-[#4ADE80] font-extrabold px-3 py-1 rounded-full uppercase border border-[#2D5A27]/20 flex items-center gap-1 w-fit">
                <LifeBuoy className="w-3.5 h-3.5" />
                24x7 Kisan Grievance Board
              </span>
              <h2 className="text-xl font-serif font-black text-white mt-2.5">
                {t.supportTitle}
              </h2>
              <p className="text-xs text-[#A0AFA0] mt-1.5 leading-relaxed">
                {t.supportSub}
              </p>
            </div>

            {!isFiling && (
              <button
                onClick={() => setIsFiling(true)}
                className="px-4 py-2.5 bg-[#2D5A27] hover:bg-[#386b32] text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all hover:shadow-lg hover:shadow-[#2D5A27]/25 border border-emerald-700/30 whitespace-nowrap self-stretch sm:self-auto justify-center"
              >
                <Plus className="w-4 h-4" />
                <span>{t.newTicketBtn}</span>
              </button>
            )}
          </div>
        </div>

        {successMsg && (
          <div className="p-4 bg-emerald-950/40 text-[#4ADE80] border border-emerald-800/40 rounded-2xl text-xs font-bold leading-relaxed">
            {successMsg}
          </div>
        )}

        {/* If Filing Form Mode */}
        {isFiling ? (
          <div className="bg-[#121812] border border-[#242D24] p-6 rounded-3xl space-y-4">
            <h3 className="font-serif text-lg font-bold text-white flex items-center gap-2">
              <Plus className="w-5 h-5 text-[#4ADE80]" />
              <span>{t.newTicketBtn}</span>
            </h3>

            <form onSubmit={handleCreateTicket} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-[#A0AFA0] uppercase block font-bold">{t.categoryTitle}</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-[#0A0D0A] border border-[#242D24] text-white p-2.5 rounded-xl text-xs focus:outline-none focus:border-[#4ADE80]"
                  >
                    <option value="general">🌾 General Farming Enquiry</option>
                    <option value="payment">💳 Buyer Payments & Rates</option>
                    <option value="mandi">🌽 Crop Sowing & Listings</option>
                    <option value="iot">🔌 IoT Sensor & Solar Pump</option>
                    <option value="advisory">🧪 Chemical/Organic Fungicides</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] text-[#A0AFA0] uppercase block font-bold">{t.subjectLabel}</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Pump fails when override active..."
                    className="w-full bg-[#0A0D0A] border border-[#242D24] text-white p-2.5 rounded-xl text-xs focus:outline-none focus:border-[#4ADE80]"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-[#A0AFA0] uppercase block font-bold">{t.descLabel}</label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Clearly type model number coordinates, observed errors, or direct query details..."
                  className="w-full bg-[#0A0D0A] border border-[#242D24] text-white p-3 rounded-xl text-xs focus:outline-none focus:border-[#4ADE80] resize-none"
                  required
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#2D5A27] hover:bg-[#386b32] text-white font-bold rounded-xl text-xs uppercase tracking-wide transition-colors"
                >
                  {t.btnSubmit}
                </button>
                <button
                  type="button"
                  onClick={() => setIsFiling(false)}
                  className="px-5 py-2.5 bg-[#0A0D0A] border border-[#242D24] text-[#A0AFA0] hover:text-white font-semibold rounded-xl text-xs transition-colors"
                >
                  {t.btnBack}
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Normal State: Active Tickets and Chat details list */
          <div className="space-y-4">
            <h3 className="font-serif text-base font-bold text-white pl-1">
              {t.ticketHeading} ({tickets.length})
            </h3>

            {tickets.length === 0 ? (
              <div className="bg-[#121812] border border-[#242D24] rounded-3xl p-8 text-center text-xs text-[#A0AFA0]">
                {t.noTickets}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Tickets Sidebar (5 cols) */}
                <div className="md:col-span-5 space-y-3 max-h-[480px] overflow-y-auto">
                  {tickets.map(ticket => {
                    const isActive = ticket.id === activeTicketId;
                    return (
                      <button
                        key={ticket.id}
                        onClick={() => setActiveTicketId(ticket.id)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 block ${
                          isActive 
                            ? 'bg-[#1A241A] border-[#2D5A27]/50 text-white' 
                            : 'bg-[#121812] border-[#242D24] text-[#A0AFA0] hover:text-white hover:border-[#2D5A27]/20'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] font-mono mb-2">
                          <span className={`${isActive ? 'text-[#4ADE80]' : 'text-[#A0AFA0]'}`}>
                            Case: #{ticket.id}
                          </span>
                          <span className={`px-2 py-0.5 rounded uppercase font-bold text-[9px] ${
                            ticket.status === 'resolved' 
                              ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/10' 
                              : 'bg-amber-950/45 text-amber-400 border border-amber-800/20'
                          }`}>
                            {ticket.status === 'resolved' ? 'Solved' : 'Open'}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold leading-snug mb-1 truncate">{ticket.subject}</h4>
                        <span className="text-[10px] text-zinc-500 block">{ticket.createdAt}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Opened ticket Chat Stream (7 cols) */}
                <div className="md:col-span-7 bg-[#121812] border border-[#242D24] p-5 rounded-3xl flex flex-col justify-between h-[480px]">
                  {curTicket ? (
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        {/* Header metadata */}
                        <div className="pb-3 border-b border-[#242D24] mb-4">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h4 className="text-sm font-bold text-white line-clamp-1">{curTicket.subject}</h4>
                            <span className="text-[10px] text-amber-400 font-mono shrink-0">#{curTicket.id}</span>
                          </div>
                          
                          <p className="text-[11px] text-[#A0AFA0] bg-[#0A0D0A] p-2.5 rounded-xl border border-[#242D24] leading-relaxed italic">
                            &ldquo;{curTicket.description}&rdquo;
                          </p>
                        </div>

                        {/* Scrolling Conversation list of replies */}
                        <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                          {curTicket.replies.map((rep, idx) => (
                            <div key={idx} className={`flex flex-col ${rep.sender === 'user' ? 'items-end' : 'items-start'}`}>
                              <div className={`p-3 rounded-2xl text-[11px] leading-relaxed max-w-[90%] ${
                                rep.sender === 'user' 
                                  ? 'bg-[#2D5A27] text-white rounded-tr-none' 
                                  : 'bg-[#0A0D0A] text-[#E0E7E0] border border-[#242D24] rounded-tl-none'
                              }`}>
                                {rep.text}
                              </div>
                              <span className="text-[8px] text-[#A0AFA0] mt-0.5 block px-1.5">{rep.createdAt}</span>
                            </div>
                          ))}

                          {chatLoading && (
                            <div className="flex items-center gap-1 text-[10px] text-[#A0AFA0]">
                              <span className="w-1.5 h-1.5 bg-[#4ADE80] rounded-full animate-ping mr-1" />
                              <span>Region Supervisor typing response...</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Reply inputs */}
                      <div className="mt-4 pt-3 border-t border-[#242D24] flex gap-2">
                        <input
                          type="text"
                          value={chatReplyText}
                          onChange={(e) => setChatReplyText(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSendReply()}
                          placeholder={t.replyPlace}
                          className="flex-1 bg-[#0A0D0A] border border-[#242D24] text-white px-3 py-2 rounded-xl text-xs placeholder-neutral-500 focus:outline-none focus:border-[#4ADE80]"
                        />
                        <button
                          onClick={handleSendReply}
                          className="p-2.5 bg-[#2D5A27] hover:bg-[#386b32] text-white rounded-xl flex items-center justify-center transition-colors"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  ) : (
                    <div className="flex h-full items-center justify-center text-center text-[#A0AFA0] text-xs">
                      Please select any technical support ticket on the left rail to view chat dialogue.
                    </div>
                  )}
                </div>

              </div>
            )}
          </div>
        )}

      </div>

      {/* FAQs Section + Helpdesk Contacts (5 Coils on LG) */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* Telephone / Email Help Center contacts Card */}
        <div className="bg-[#121812] border border-[#242D24] rounded-3xl p-5 text-left">
          <h3 className="font-serif text-base font-bold text-white mb-4 flex items-center gap-2">
            <LifeBuoy className="w-5 h-5 text-[#B19470]" />
            <span>Kisan Call Center / Support Desk</span>
          </h3>

          <div className="space-y-4">
            
            {/* National hotline */}
            <div className="p-3.5 bg-[#0A0D0A] rounded-2xl border border-[#242D24] flex items-start gap-3">
              <div className="p-2 bg-amber-950/40 border border-amber-800/30 rounded-xl">
                <Phone className="w-4 h-4 text-[#B19470]" />
              </div>
              <div>
                <span className="text-[10px] text-[#A0AFA0] uppercase font-bold block">{t.hotline}</span>
                <p className="text-sm font-extrabold text-[#B19470] mt-0.5">{t.hotlineNum}</p>
                <p className="text-[9px] text-zinc-500 italic mt-0.5">{t.hotlineDesc}</p>
              </div>
            </div>

            {/* Email */}
            <div className="p-3.5 bg-[#0A0D0A] rounded-2xl border border-[#242D24] flex items-start gap-3">
              <div className="p-2 bg-emerald-950/40 border border-emerald-800/30 rounded-xl">
                <Mail className="w-4 h-4 text-[#4ADE80]" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] text-[#A0AFA0] uppercase font-bold block">{t.emailAgent}</span>
                <a 
                  href="mailto:support@kisanseva.gov.in" 
                  className="text-xs font-bold text-[#4ADE80] mt-0.5 hover:underline block truncate"
                >
                  {t.emailAgentBtn}
                </a>
                <p className="text-[9px] text-[#A0AFA0] mt-0.5">Prompt response within 4 hours maximum.</p>
              </div>
            </div>

            {/* User details badge */}
            <div className="p-3 bg-[#1A241A] rounded-2xl border border-[#2D5A27]/20 text-[10px] text-[#A0AFA0] flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-[#4ADE80]" />
              <div>
                Logged profile: <strong className="text-white">{user.name}</strong> ({user.agriId})
              </div>
            </div>

          </div>
        </div>

        {/* FAQs list accordion */}
        <div className="bg-[#121812] border border-[#242D24] rounded-3xl p-5">
          <h3 className="font-serif text-base font-bold text-white mb-3.5 flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#4ADE80]" />
            <span>{t.faqHeading}</span>
          </h3>

          {/* Search bar helper */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#A0AFA0]" />
            <input
              type="text"
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              placeholder={t.faqSearchPlace}
              className="w-full bg-[#0A0D0A] border border-[#242D24] text-white pl-9 pr-4 py-2 rounded-xl text-[11px] focus:outline-none focus:border-[#4ADE80]"
            />
          </div>

          {/* Faq Items */}
          <div className="space-y-2 max-h-[290px] overflow-y-auto pr-1">
            {filteredFaqs.map((faq, index) => {
              const isExpanded = index === expandedFaqIdx;
              const qText = faq.q[language] || faq.q['en'];
              const aText = faq.a[language] || faq.a['en'];
              return (
                <div 
                  key={index}
                  className="bg-[#0A0D0A] border border-[#242D24] rounded-xl overflow-hidden transition-all text-xs"
                >
                  <button
                    onClick={() => setExpandedFaqIdx(isExpanded ? null : index)}
                    className="w-full p-3.5 text-left flex justify-between items-center text-white hover:text-[#4ADE80] font-bold"
                  >
                    <span>{qText}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-[#A0AFA0] shrink-0 ml-1" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#A0AFA0] shrink-0 ml-1" />
                    )}
                  </button>
                  {isExpanded && (
                    <div className="p-3.5 pt-0 border-t border-[#242D24]/60 text-[11px] text-[#A0AFA0] leading-relaxed bg-[#121812]/40 font-medium">
                      {aText}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
}
