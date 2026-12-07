import { 
  Sprout, 
  ShieldCheck, 
  ArrowRight, 
  Clock, 
  Cpu, 
  CheckCircle,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  Sun,
  Moon
} from "lucide-react";

interface LogoutPageProps {
  onLoginAgain: () => void;
  language: 'en' | 'hi' | 'gu';
  theme: 'day' | 'night';
  setTheme?: (theme: 'day' | 'night') => void;
}

export default function LogoutPage({ onLoginAgain, language, theme, setTheme }: LogoutPageProps) {
  
  const translations = {
    en: {
      loggedOut: "Logged Out Safely",
      goodbye: "Aapka Din Shubh Ho!",
      subtitle: "Your digital farming workspace and IoT diagnostic telemetry session has been cleanly encrypted and closed. You have been successfully signed out of the central mandis.",
      secAlert: "All temporary session files, grain bidding records, and cache channels are fully secured and cleared from this browser container.",
      sessionTitle: "Session Security Verification",
      telemetryStatus: "IoT Telemetry Feed",
      telemetryDesc: "Decoupled cleanly & safe",
      tradeStatus: "Direct Trade Channel",
      tradeDesc: "Secure local ledger offline",
      minderStatus: "AI Crop Pathologist",
      minderDesc: "Diagnostic engine sleeping",
      actionReturn: "Return to Login Portal",
      actionSupport: "Access Digital Helpdesk",
      footerNote: "KisanSeva Smart Systems Protocol • Port 3000 Secured"
    },
    hi: {
      loggedOut: "सुरक्षित रूप से लॉग आउट किया गया",
      goodbye: "आपका दिन शुभ हो!",
      subtitle: "आपकी डिजिटल खेती का कार्यक्षेत्र और IoT मृदा निदान सत्र सुरक्षित रूप से एन्क्रिप्ट और बंद कर दिया गया है। आप केंद्रीय मंडियों से सफलतापूर्वक साइन आउट हो चुके हैं।",
      secAlert: "सभी अस्थाई सत्र फ़ाइलें, फसल बोली रिकॉर्ड और कैशे चैनल इस ब्राउज़र कंटेनर से पूरी तरह से साफ़ और सुरक्षित कर दिए गए हैं।",
      sessionTitle: "सत्र सुरक्षा सत्यापन",
      telemetryStatus: "IoT मृदा टेलिमेट्री",
      telemetryDesc: "पूरी तरह से सुरक्षित बंद",
      tradeStatus: "सीधा व्यापार चैनल",
      tradeDesc: "सत्र बहीखाता सुरक्षित",
      minderStatus: "AI फसल चिकित्सक",
      minderDesc: "निदान इंजन बंद स्थिति",
      actionReturn: "लॉगिन पोर्टल पर लौटें",
      actionSupport: "सहायता केंद्र खोलें",
      footerNote: "किसानसेवा स्मार्ट सिस्टम्स प्रोटोकॉल • पोर्ट 3000 सुरक्षित"
    },
    gu: {
      loggedOut: "સુરક્ષિત રીતે લોગ આઉટ થયા",
      goodbye: "આપનો દિવસ શુભ રહે!",
      subtitle: "તમારું ડિજિટલ ફાર્મિંગ વર્કસ્પેસ અને IoT સેન્સર ટેલિમેટ્રી સત્ર સુરક્ષિત રીતે એન્ક્રિપ્ટ કરી બંધ કરવામાં આવ્યું છે. તમે મંડી ટ્રેડિંગ ચેનલમાંથી સફળતાપૂર્વક સાઇન આઉટ થયા છો.",
      secAlert: "સત્રની તમામ અસ્થાયી વિગતો, પાકની બોલીના રેકોર્ડ્સ અને સ્થાનિક કેશ આ બ્રાઉઝર કન્ટેનરમાંથી સંપૂર્ણ નિયમ મુજબ સાફ કરવામાં આવ્યા છે.",
      sessionTitle: "સત્ર સુરક્ષા ચકાસણી",
      telemetryStatus: "IoT ટેલિમેટ્રી ફીડ",
      telemetryDesc: "સુરક્ષિત બંધ અને ટેસ્ટ ઓકે",
      tradeStatus: "સીધું વેચાણ નેટવર્ક",
      tradeDesc: "સ્થાનિક ખાતાવહી સંગ્રહિત",
      minderStatus: "AI પાક રોગ નિષ્ણાત",
      minderDesc: "રોગ નિદાન એન્જિન સ્લીપ મોડમાં",
      actionReturn: "ફરી લોગિન કરો",
      actionSupport: "સહાયતા કેન્દ્ર સંપર્ક",
      footerNote: "કિસાનસેવા સ્માર્ટ સિસ્ટમ્સ પ્રોટોકોલ • પોર્ટ 3000 સુરક્ષિત"
    }
  }[language] || {
    loggedOut: "Logged Out Safely",
    goodbye: "Aapka Din Shubh Ho!",
    subtitle: "Your digital farming workspace and IoT diagnostic telemetry session has been cleanly encrypted and closed. You have been successfully signed out of the central mandis.",
    secAlert: "All temporary session files, grain bidding records, and cache channels are fully secured and cleared from this browser container.",
    sessionTitle: "Session Security Verification",
    telemetryStatus: "IoT Telemetry Feed",
    telemetryDesc: "Decoupled cleanly & safe",
    tradeStatus: "Direct Trade Channel",
    tradeDesc: "Secure local ledger offline",
    minderStatus: "AI Crop Pathologist",
    minderDesc: "Diagnostic engine sleeping",
    actionReturn: "Return to Login Portal",
    actionSupport: "Access Digital Helpdesk",
    footerNote: "KisanSeva Smart Systems Protocol • Port 3000 Secured"
  };

  const isDay = theme === 'day';

  return (
    <div className={`min-h-screen ${isDay ? "theme-day bg-[#f4f6f4] text-[#121a12]" : "bg-[#060806] text-[#E0E7E0]"} flex flex-col md:flex-row antialiased relative overflow-hidden font-sans transition-colors duration-300`}>
      
      {/* Immersive crop image backdrop - right portion on desktop */}
      <div className="hidden md:flex md:w-1/2 lg:w-3/5 bg-cover bg-center relative p-12 flex-col justify-between"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1200")' }}>
        
        {/* Dark elegant forest overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#050805]/95 via-[#0c130c]/85 to-transparent z-0" />
        
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/20 backdrop-blur-md rounded-xl border border-emerald-500/35 flex items-center justify-center">
              <Sprout className="w-5.5 h-5.5 text-emerald-400" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white block">KisanSeva</span>
              <span className="text-[9px] text-[#4ADE80] uppercase tracking-widest font-black block">AgriSmart Hub</span>
            </div>
          </div>

          {/* Theme changer switch inside logout block */}
          {setTheme && (
            <button 
              onClick={() => setTheme(isDay ? 'night' : 'day')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-wider backdrop-blur-md cursor-pointer transition-all ${
                isDay 
                  ? 'bg-amber-100/70 border-amber-500/20 text-[#7C2D12]' 
                  : 'bg-white/5 border-white/10 text-amber-400'
              }`}
            >
              {isDay ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#B45309]" />
                  <span>Day Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-amber-400" />
                  <span>Night Mode</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="relative z-10 my-auto max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[#4ADE80] text-[10px] font-black uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Secure Session Ended Successfully
          </div>
          <h2 className="text-4xl lg:text-5.5xl font-serif text-white tracking-tight leading-[1.1] font-bold">
            {translations.goodbye}
          </h2>
          <p className="text-zinc-300 text-sm leading-relaxed">
            Your telemetry pipelines are safely stowed away. You can log back in at any time to re-enable continuous IoT diagnostic feeds, view market listings, or chat with KisanSeva AI.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-2xl">
              <span className="text-[9px] text-zinc-400 uppercase font-black tracking-wider block mb-1">Telemetry Status</span>
              <span className="text-xs font-black text-[#4ADE80] font-mono uppercase">Inactive / Protected</span>
            </div>
            <div className="p-4 bg-white/[0.03] backdrop-blur-md border border-white/[0.06] rounded-2xl">
              <span className="text-[9px] text-zinc-400 uppercase font-black tracking-wider block mb-1">SST Authentication</span>
              <span className="text-xs font-black text-amber-400 font-mono uppercase">Cleared Cleanly</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-[10px] text-zinc-400 flex items-center gap-2 font-mono">
          <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
          <span>Central Gateway Port #3000 Connection Terminated</span>
        </div>
      </div>

      {/* CORE LOGOUT INTERFACE PANEL */}
      <div className={`w-full md:w-1/2 lg:w-2/5 flex flex-col justify-center items-center p-6 sm:p-12 relative z-10 ${isDay ? "bg-[#f4f6f4]" : "bg-[#070A07]"}`}>
        
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className={`w-full max-w-md ${isDay ? "bg-white border-black/10 text-black shadow-xl" : "bg-white/[0.02] border-white/[0.07] backdrop-blur-2xl text-white"} border rounded-3xl p-6 sm:p-8 relative`}>
          
          {/* Logo on mobile only */}
          <div className="flex md:hidden items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-500/10 rounded-xl border border-emerald-500/25 flex items-center justify-center">
                <Sprout className="w-5.5 h-5.5 text-emerald-500" />
              </div>
              <div className="text-left">
                <span className="text-md font-extrabold text-emerald-600 block">KisanSeva</span>
                <span className="text-[8px] text-zinc-500 uppercase tracking-widest font-black block">AgriSmart AI</span>
              </div>
            </div>

            {setTheme && (
              <button 
                onClick={() => setTheme(isDay ? 'night' : 'day')}
                className={`p-2 rounded-xl border shadow-inner ${isDay ? "bg-zinc-100 border-zinc-200" : "bg-white/[0.02] border-white/[0.06]"}`}
              >
                {isDay ? <Moon className="w-4 h-4 text-zinc-700" /> : <Sun className="w-4 h-4 text-amber-400" />}
              </button>
            )}
          </div>

          {/* Secure Logout Feedback */}
          <div className="text-left mb-6">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${isDay ? "bg-emerald-100 border border-emerald-300" : "bg-emerald-500/10 border border-emerald-500/30"}`}>
              <ShieldCheck className={`w-6 h-6 ${isDay ? "text-emerald-700" : "text-emerald-400"}`} />
            </div>
            
            <h1 className={`text-2xl font-black ${isDay ? "text-zinc-900" : "text-white"}`}>
              {translations.loggedOut}
            </h1>
            <p className={`text-xs ${isDay ? "text-zinc-600" : "text-zinc-400"} mt-2 leading-relaxed`}>
              {translations.subtitle}
            </p>
          </div>

          <div className={`border-t ${isDay ? "border-zinc-200" : "border-white/[0.08]"} pt-5 space-y-4`}>
            
            {/* Safe clear notice badge */}
            <div className={`p-3.5 rounded-2xl border text-xs leading-relaxed ${
              isDay 
                ? "bg-zinc-50 border-zinc-200/80 text-zinc-700" 
                : "bg-white/[0.01] border-white/[0.04] text-zinc-300"
            }`}>
              <div className="flex gap-2.5 items-start">
                <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${isDay ? "text-emerald-600" : "text-emerald-400"}`} />
                <span className="font-semibold">{translations.secAlert}</span>
              </div>
            </div>

            {/* Micro Session Audit Diagnostics */}
            <div>
              <h3 className={`text-[10px] font-black uppercase tracking-wider mb-3 ${isDay ? "text-zinc-500" : "text-zinc-400"}`}>
                {translations.sessionTitle}
              </h3>

              <div className="space-y-2">
                <div className={`p-3 rounded-xl border flex items-center justify-between ${
                  isDay ? "bg-emerald-50/50 border-emerald-100" : "bg-[#090b09] border-emerald-500/15"
                }`}>
                  <div className="flex items-center gap-2.5">
                    <Cpu className={`w-4 h-4 ${isDay ? "text-emerald-700" : "text-emerald-400"}`} />
                    <span className="text-xs font-bold">{translations.telemetryStatus}</span>
                  </div>
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${
                    isDay ? "bg-emerald-100 text-emerald-800" : "bg-emerald-500/10 text-emerald-400"
                  }`}>
                    {translations.telemetryDesc}
                  </span>
                </div>

                <div className={`p-3 rounded-xl border flex items-center justify-between ${
                  isDay ? "bg-zinc-50 border-zinc-200" : "bg-white/[0.01] border-white/[0.04]"
                }`}>
                  <div className="flex items-center gap-2.5">
                    <Clock className={`w-4 h-4 ${isDay ? "text-zinc-600" : "text-zinc-400"}`} />
                    <span className="text-xs font-bold">{translations.tradeStatus}</span>
                  </div>
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${
                    isDay ? "bg-zinc-100 text-zinc-700" : "bg-white/[0.03] text-zinc-400"
                  }`}>
                    {translations.tradeDesc}
                  </span>
                </div>

                <div className={`p-3 rounded-xl border flex items-center justify-between ${
                  isDay ? "bg-zinc-50 border-zinc-200" : "bg-white/[0.01] border-white/[0.04]"
                }`}>
                  <div className="flex items-center gap-2.5">
                    <HelpCircle className={`w-4 h-4 ${isDay ? "text-zinc-600" : "text-zinc-400"}`} />
                    <span className="text-xs font-bold">{translations.minderStatus}</span>
                  </div>
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${
                    isDay ? "bg-zinc-100 text-zinc-700" : "bg-white/[0.03] text-zinc-400"
                  }`}>
                    {translations.minderDesc}
                  </span>
                </div>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-4 space-y-2.5">
              <button
                onClick={onLoginAgain}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-black font-black rounded-xl text-xs sm:text-sm uppercase tracking-wide transition-all flex items-center justify-center gap-1.5 shadow-[0_4px_16px_rgba(16,185,129,0.25)] cursor-pointer"
              >
                <span>{translations.actionReturn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  // Prompt showing demo information in elegant non-intrusive alert
                  alert("KisanSeva Help Center is always online! Call +91 1800-180-1551 (Kisan Call Center) for government support.");
                }}
                className={`w-full py-2.5 border rounded-xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  isDay 
                    ? "bg-transparent border-zinc-300 hover:bg-zinc-50 text-zinc-800" 
                    : "bg-transparent border-white/[0.08] hover:bg-white/[0.03] text-zinc-300"
                }`}
              >
                <span>{translations.actionSupport}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

        <div className="mt-8 text-zinc-500 text-[10px] font-medium max-w-xs text-center font-mono uppercase tracking-wider">
          {translations.footerNote}
        </div>
      </div>
    </div>
  );
}
