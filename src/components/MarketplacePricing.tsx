import { useState } from "react";
import { 
  TrendingUp, 
  Tag, 
  CheckCircle2, 
  ChevronRight, 
  MapPin, 
  Scale, 
  Info,
  Check,
  X,
  PhoneCall,
  Flame,
  User,
  MessagesSquare
} from "lucide-react";
import { DirectOffer, Product, User as UserType } from "../types";

interface MarketplacePricingProps {
  user: UserType;
  language: 'en' | 'hi' | 'gu';
  offers: DirectOffer[];
  onAcceptOffer: (id: string) => void;
  onDeclineOffer: (id: string) => void;
  onAddOffer: (offer: DirectOffer) => void;
}

// Fixed mock crop prices representing a comprehensive reference "pricing section"
const MARKET_INDEX = [
  { crop: { en: "Basmati Paddy", hi: "बासमती धान", gu: "બાસમતી ડાંગર" }, min: 3600, max: 4200, msp: 2183, trend: "up", state: "Punjab-Haryana" },
  { crop: { en: "Wheat (Grade A)", hi: "गेहूं (ग्रेड ए)", gu: "ઘઉં (ગ્રેડ એ)" }, min: 2275, max: 2500, msp: 2275, trend: "up", state: "MP-UP" },
  { crop: { en: "Mustard Seed", hi: "सरसों बीज", gu: "રાયડો (સરસવ)" }, min: 5200, max: 5850, msp: 5650, trend: "up", state: "Rajasthan" },
  { crop: { en: "Cotton (Long)", hi: "कपास (लंबा रेशा)", gu: "રૂ (કપાસ ૨૯ મીમી)" }, min: 6800, max: 7420, msp: 7020, trend: "down", state: "Gujarat" },
  { crop: { en: "Soybean", hi: "सोयाबीन", gu: "સોયાબીન" }, min: 4100, max: 4800, msp: 4600, trend: "stable", state: "Indore, MP" },
  { crop: { en: "Yellow Maize", hi: "पीला मक्का", gu: "પીળી મકાઈ" }, min: 1850, max: 2150, msp: 2090, trend: "up", state: "Bihar-UP" }
];

export default function MarketplacePricing({
  user,
  language,
  offers,
  onAcceptOffer,
  onDeclineOffer,
  onAddOffer
}: MarketplacePricingProps) {
  const [selectedCropIndex, setSelectedCropIndex] = useState<number | null>(0);

  const t = {
    en: {
      pricingHeader: "Current Mandi MSP & Pricing Index",
      pricingIntro: "Government Minimum Support Price (MSP) vs Spot Mandi Price records.",
      headerCrop: "Crop",
      headerSpotRange: "Spot Range",
      headerMsp: "Govt MSP (₹)",
      headerState: "Major Hub",
      headerTrend: "Trend",
      negTitle: "Direct Negotiator Ledger",
      negIntroStatus: "Track of online price offers and direct transactions on posted crops.",
      btnAccept: "Accept Offer",
      btnDecline: "Decline",
      statusAccepted: "Accepted & Contacting",
      statusDeclined: "Rejected",
      statusPending: "Awaiting Reply",
      emptyOffers: "No negotiation offers recorded yet. Go to Mandi Marketplace, choose a product, and hit 'Contact Seller' to send an offer!",
      mspInfoTip: "MSP is the guaranteed minimum price set by the Government on which crops are procured directly.",
      buyerTag: "Buyer:",
      sellerTag: "Seller:"
    },
    hi: {
      pricingHeader: "वर्तमान मंडी सरकारी एमएसपी और मूल्य सूचकांक",
      pricingIntro: "भारत सरकार द्वारा घोषित न्यूनतम समर्थन मूल्य (MSP) बनाम चालू मंडी रेट तुलना तालिका।",
      headerCrop: "फसल नाम",
      headerSpotRange: "मंडी रेट रेंज (₹)",
      headerMsp: "सरकारी MSP (₹)",
      headerState: "मुख्य राज्य",
      headerTrend: "रुझान",
      negTitle: "प्रत्यक्ष बातचीत एवं मूल्य समझौता बही",
      negIntroStatus: "फसलों पर खरीदारों द्वारा दिए गए सीधे मूल्य प्रस्तावों और मोल-भाव का ब्यौरा।",
      btnAccept: "प्रस्ताव स्वीकार करें",
      btnDecline: "खारिज करें",
      statusAccepted: "स्वीकृत (सम्पर्क विवरण देखें)",
      statusDeclined: "अस्वीकृत",
      statusPending: "जवाब की प्रतीक्षा है",
      emptyOffers: "अभी तक कोई मूल्य मोल-भाव दर्ज नहीं हुआ है। मंडी में जाकर किसी उत्पाद पर 'Contact Seller' दबाएं और सीधे अपनी दर दर्ज करें!",
      mspInfoTip: "न्यूनतम समर्थन मूल्य (MSP) सरकार द्वारा तय वह गारंटीकृत कीमत है जिस पर किसानों से सीधे उपज खरीदी जाती है।",
      buyerTag: "खरीदार:",
      sellerTag: "विक्रेता:"
    },
    gu: {
      pricingHeader: "વર્તમાન સરકારી ટેકાના ભાવ (MSP) અને માર્કેટ યાર્ડ ઇન્ડેક્સ",
      pricingIntro: "ખેતીવાડી મંત્રાલય દ્વારા નક્કી કરેલા ટેકાના ભાવ (MSP) અને અત્યારના માર્કેટ ભાવ ની સીધી સરખામણી.",
      headerCrop: "પાકનું નામ",
      headerSpotRange: "માર્કેટ યાર્ડ રેન્જ",
      headerMsp: "ટેકાનો ભાવ (MSP)",
      headerState: "મુખ્ય સેન્ટર",
      headerTrend: "ટ્રેન્ડ",
      negTitle: "સીધા ખરીદ-વેચાણ પ્રસ્તાવ ખાતાવહી",
      negIntroStatus: "ખેડૂત અને ખરીદદારો વચ્ચે ચાલતા ટેકાના ભાવ અને સીધા સોદાઓનું ટ્રેકિંગ લિસ્ટ.",
      btnAccept: "ઑફર સ્વીકારો",
      btnDecline: "અસ્વીકાર",
      statusAccepted: "સોદો નક્કી થયો (વાત કરો)",
      statusDeclined: "નામંજૂર",
      statusPending: "પ્રત્યુત્તરની રાહ છે",
      emptyOffers: "હજુ સુધી કોઈ ભાવ સોદો નોંધાયો નથી. મંડી સેક્શનમાં જઈ ઉત્પાદન પર 'સંપર્ક કરો' બટન દબાવી નવી કિંમત મોકલો!",
      mspInfoTip: "ન્યૂનતમ ટેકાનો ભાવ (MSP) એ સરકાર દ્વારા નક્કી કરાયેલ પાક ખરીદીની લઘુત્તમ ગેરંટી કિંમત છે.",
      buyerTag: "ખરીદનાર:",
      sellerTag: "ખેડૂત:"
    }
  }[language] || {
    pricingHeader: "Current Mandi MSP & Pricing Index",
    pricingIntro: "Government Minimum Support Price (MSP) vs Spot Mandi Price records.",
    headerCrop: "Crop",
    headerSpotRange: "Spot Range",
    headerMsp: "Govt MSP (₹)",
    headerState: "Major Hub",
    headerTrend: "Trend",
    negTitle: "Direct Negotiator Ledger",
    negIntroStatus: "Track of online price offers and direct transactions on posted crops.",
    btnAccept: "Accept Offer",
    btnDecline: "Decline",
    statusAccepted: "Accepted & Contacting",
    statusDeclined: "Rejected",
    statusPending: "Awaiting Reply",
    emptyOffers: "No negotiation offers recorded yet. Go to Mandi Marketplace, choose a product, and hit 'Contact Seller' to send an offer!",
    mspInfoTip: "MSP is the guaranteed minimum price set by the Government on which crops are procured directly.",
    buyerTag: "Buyer:",
    sellerTag: "Seller:"
  };

  const selectedCrop = selectedCropIndex !== null ? MARKET_INDEX[selectedCropIndex] : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
      
      {/* LEFT AREA: Mandi Pricing Cards Section (7 Cols on LG) */}
      <div className="lg:col-span-7 space-y-6">
        
        <div className="bg-[#121812] border border-[#242D24] rounded-3xl p-6">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-[#4ADE80]" />
            <h2 className="text-xl font-serif font-black text-white">
              {t.pricingHeader}
            </h2>
          </div>
          <p className="text-xs text-[#A0AFA0] leading-relaxed mb-6">
            {t.pricingIntro}
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#242D24] text-[#A0AFA0] font-bold text-left uppercase text-[9px] tracking-wider">
                  <th className="pb-3">{t.headerCrop}</th>
                  <th className="pb-3 text-center">{t.headerSpotRange}</th>
                  <th className="pb-3 text-center">{t.headerMsp}</th>
                  <th className="pb-3 text-right">{t.headerState}</th>
                  <th className="pb-3 text-right pr-2">{t.headerTrend}</th>
                </tr>
              </thead>
              <tbody>
                {MARKET_INDEX.map((item, index) => {
                  const isSelected = selectedCropIndex === index;
                  const nameStr = item.crop[language] || item.crop['en'];
                  return (
                    <tr 
                      key={index}
                      onClick={() => setSelectedCropIndex(index)}
                      className={`border-b border-[#242D24]/60 cursor-pointer transition-all duration-150 group hover:bg-[#1A241A]/20 ${
                        isSelected ? 'bg-[#1A241A] text-white font-semibold' : 'text-[#E0E7E0]'
                      }`}
                    >
                      <td className="py-3 px-2 flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 text-[#B19470]" />
                        <span className="group-hover:text-[#4ADE80] transition-colors">{nameStr}</span>
                      </td>
                      <td className="py-3 text-center font-bold text-amber-500">
                        ₹{item.min}/Qtl - ₹{item.max}/Qtl
                      </td>
                      <td className="py-3 text-center text-[#4ADE80] font-mono">
                        ₹{item.msp}
                      </td>
                      <td className="py-3 text-right text-[#A0AFA0]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#B19470]" />
                          {item.state}
                        </span>
                      </td>
                      <td className="py-3 text-right pr-2">
                        {item.trend === 'up' && <span className="text-[#4ADE80] font-extrabold font-mono">▲ UP</span>}
                        {item.trend === 'down' && <span className="text-rose-500 font-extrabold font-mono">▼ DOWN</span>}
                        {item.trend === 'stable' && <span className="text-[#A0AFA0] font-extrabold font-mono">━ STABLE</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="p-3 bg-[#0A0D0A] rounded-2xl border border-[#242D24] mt-4 flex items-start gap-2.5 text-[10px] text-[#A0AFA0] leading-relaxed">
            <Info className="w-4 h-4 text-[#B19470] shrink-0 mt-0.5" />
            <span>
              {t.mspInfoTip} <strong>PM-AASHA</strong> schemes coordinate these central purchase buffers.
            </span>
          </div>
        </div>

        {/* Selected crop interactive highlight visual card */}
        {selectedCrop && (
          <div className="bg-[#121812] border border-[#2D5A27]/20 rounded-3xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#4ADE80]/5 rounded-bl-full pointer-events-none" />
            <div>
              <span className="text-[9px] bg-[#2D5A27]/40 text-[#4ADE80] px-2 py-0.5 rounded font-bold uppercase">
                Active Mandi Analysis
              </span>
              <h3 className="font-serif text-lg font-bold text-white mt-1.5">
                {selectedCrop.crop[language] || selectedCrop.crop['en']} Pricing Outlook
              </h3>
              <p className="text-xs text-[#A0AFA0] mt-1">
                Highest registered volumes traded in regional <strong className="text-white">{selectedCrop.state}</strong> grids.
              </p>
            </div>

            <div className="bg-[#0A0D0A] p-4 rounded-2xl border border-[#242D24] shrink-0 flex items-center gap-4">
              <div className="text-center">
                <span className="text-[9px] uppercase tracking-wider text-[#A0AFA0]">Govt MSP</span>
                <p className="font-mono text-base font-bold text-[#4ADE80]">₹{selectedCrop.msp}</p>
              </div>
              <div className="w-[1px] h-8 bg-[#242D24]" />
              <div className="text-center">
                <span className="text-[9px] uppercase tracking-wider text-[#A0AFA0]">Market Max</span>
                <p className="font-mono text-base font-bold text-amber-500">₹{selectedCrop.max}</p>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* RIGHT AREA: Direct Negotiation Ledger Form / Dashboard (5 Cols on LG) */}
      <div className="lg:col-span-5 space-y-6">
        
        <div className="bg-[#121812] border border-[#242D24] rounded-3xl p-5">
          <h3 className="font-serif text-base font-bold text-white mb-1.5 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#B19470]" />
            <span>{t.negTitle}</span>
          </h3>
          <p className="text-[11px] text-[#A0AFA0] leading-relaxed mb-4 pb-3 border-b border-[#242D24]">
            {t.negIntroStatus}
          </p>

          {offers.length === 0 ? (
            <div className="p-6 bg-[#0A0D0A] border border-[#242D24] rounded-2xl text-center text-xs text-[#A0AFA0] leading-relaxed">
              {t.emptyOffers}
            </div>
          ) : (
            <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
              {offers.map(offer => {
                // If farmer logs in: they act as seller (they can accept/decline offers from buyers).
                // If buyer logs in: they act as buyer (they see their outgoing offers status).
                const isUserSeller = user.role === 'farmer';
                
                return (
                  <div 
                    key={offer.id} 
                    className={`p-4 rounded-2xl border text-xs text-left transition-all ${
                      offer.status === 'accepted' 
                        ? 'bg-emerald-950/20 border-emerald-800/20' 
                        : offer.status === 'declined' 
                        ? 'bg-rose-950/10 border-rose-900/10 text-neutral-500' 
                        : 'bg-[#0A0D0A] border-[#242D24]'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2.5">
                      <div>
                        <span className="text-[9px] font-mono uppercase bg-[#121812] border border-[#242D24] px-2 py-0.5 rounded text-[#A0AFA0]">
                          Offer ID: #{offer.id}
                        </span>
                        <h4 className="font-bold text-white text-xs mt-1.5">
                          {offer.productTitle}
                        </h4>
                      </div>

                      <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded ${
                        offer.status === 'accepted' 
                          ? 'bg-emerald-900/30 text-[#4ADE80] border border-emerald-800/10' 
                          : offer.status === 'declined' 
                          ? 'bg-rose-950/40 text-rose-400 border border-rose-900/10' 
                          : 'bg-amber-950/40 text-amber-400 border border-amber-800/10'
                      }`}>
                        {offer.status === 'accepted' ? t.statusAccepted : offer.status === 'declined' ? t.statusDeclined : t.statusPending}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 bg-[#121812]/50 p-2.5 rounded-xl border border-[#242D24] mb-3 leading-relaxed">
                      <div>
                        <span className="text-[8px] uppercase text-[#A0AFA0] font-bold block">{isUserSeller ? t.buyerTag : t.sellerTag}</span>
                        <p className="font-bold text-white truncate text-[11px]">{isUserSeller ? offer.buyerName : offer.sellerName}</p>
                      </div>
                      <div className="border-l border-[#242D24] pl-2">
                        <span className="text-[8px] uppercase text-[#A0AFA0] font-bold block">Proposed Rate</span>
                        <p className="font-mono font-black text-amber-500 text-[11px]">
                          ₹{offer.offerPrice} <span className="text-[9px] font-normal text-[#A0AFA0]">/ Qty: {offer.qtyRequested}</span>
                        </p>
                      </div>
                    </div>

                    {offer.message && (
                      <p className="text-[11px] text-[#A0AFA0] bg-[#121812] p-2.5 rounded-xl border border-[#242D24] mb-3 leading-relaxed italic">
                        &ldquo;{offer.message}&rdquo;
                      </p>
                    )}

                    {/* Interactive Accept / Decline actions if user is the Seller (Farmer) and status is pending */}
                    {isUserSeller && offer.status === 'pending' && (
                      <div className="flex h-8 gap-2 pt-1">
                        <button
                          onClick={() => onAcceptOffer(offer.id)}
                          className="flex-1 bg-[#2D5A27] hover:bg-[#386b32] text-white rounded-lg font-bold text-[10px] uppercase flex items-center justify-center gap-1 transition-colors"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Accept</span>
                        </button>
                        <button
                          onClick={() => onDeclineOffer(offer.id)}
                          className="px-3 bg-[#0A0D0A] hover:bg-rose-950/20 text-[#A0AFA0] hover:text-rose-400 border border-[#242D24] hover:border-rose-900/30 rounded-lg font-bold text-[10px] uppercase transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    {/* Contact information when accepted */}
                    {offer.status === 'accepted' && (
                      <div className="pt-2 border-t border-[#242D24] flex items-center justify-between">
                        <span className="text-[10px] text-zinc-500 font-mono">Verified Trade Node</span>
                        <a 
                          href={`tel:${isUserSeller ? "+919426188902" : offer.sellerPhone}`}
                          className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-[10px] font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                        >
                          <PhoneCall className="w-3 h-3" />
                          <span>Ring partner</span>
                        </a>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
