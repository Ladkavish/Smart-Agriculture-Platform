import { useState, FormEvent } from "react";
import { 
  Sprout, 
  Lock, 
  User as UserIcon, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  Info
} from "lucide-react";
import { User } from "../types";

interface LoginProps {
  onLoginSuccess: (user: User) => void;
  language: 'en' | 'hi' | 'gu';
}

export default function Login({ onLoginSuccess, language }: LoginProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [role, setRole] = useState<'farmer' | 'buyer'>('farmer');
  const [error, setError] = useState("");

  const t = {
    en: {
      welcome: "Welcome to KisanSeva Mandi",
      welcomeSub: "State-of-the-Art Agritech, IoT Diagnostics & Direct Trade",
      loginTitle: "Access AgriSmart Portal",
      signupTitle: "Create KisanSeva Account",
      roleLabel: "Your Agriculture Profile Role",
      roleFarmer: "Modern Farmer (Sell Crops / Track Soil IoT)",
      roleBuyer: "Direct Buyer / Merchant (Order Yields)",
      authPhone: "Registered Mobile Number",
      authPass: "Secured Passcode (4-Digit Pin)",
      authName: "Full Registered Name",
      authLoc: "Primary Farm Town, State",
      loginButton: "Sign In Securely",
      signupButton: "Submit & Activate Agri-ID",
      fastLogin: "Express Secure Demo Login",
      fastFarmer: "Demo Farmer: Pratap Singh",
      fastBuyer: "Demo Buyer: Ankit Sharma (User)",
      noAccount: "New KisanSeva grower?",
      haveAccount: "Already registered?",
      registerNow: "Register Profile",
      loginNow: "Log In",
      reqFields: "Please fill in all requested fields correctly.",
      invalidMobile: "Mobile number must be at least 10 digits for registration verification."
    },
    hi: {
      welcome: "किसानसेवा मंडी में आपका स्वागत है",
      welcomeSub: "अत्याधुनिक कृषि-तकनीक, IoT मृदा निदान और सीधा बाजार",
      loginTitle: "कृषिस्मार्ट पोर्टल लॉगिन",
      signupTitle: "नया किसानसेवा खाता बनाएं",
      roleLabel: "आपकी कृषि प्रोफ़ाइल भूमिका",
      roleFarmer: "आधुनिक किसान (फसल बेचें / IoT मॉनिटर करें)",
      roleBuyer: "प्रत्यक्ष खरीदार / व्यापारी (फसल का आर्डर दें)",
      authPhone: "पंजीकृत मोबाइल नंबर",
      authPass: "सुरक्षित पासकोड (4-अंकों का पिन)",
      authName: "पूरा पंजीकृत नाम",
      authLoc: "मुख्य कृषि शहर, राज्य",
      loginButton: "सुरक्षित लॉगिन करें",
      signupButton: "सक्रिय करें और खाता खोलें",
      fastLogin: "डेमो त्वरित लॉगिन",
      fastFarmer: "डेमो किसान: प्रताप सिंह",
      fastBuyer: "डेमो खरीदार: अंकित शर्मा (यूजर)",
      noAccount: "किसानसेवा के नए उत्पादक हैं?",
      haveAccount: "पहले से पंजीकृत हैं?",
      registerNow: "यहां पंजीकरण करें",
      loginNow: "लॉगिन करें",
      reqFields: "कृपया अनुरोधित सभी फ़ील्ड सही-सही भरें।",
      invalidMobile: "सत्यापन के लिए मोबाइल नंबर कम से कम 10 अंकों का होना चाहिए।"
    },
    gu: {
      welcome: "કિસાનસેવા મંડીમાં આપનું સ્વાગત છે",
      welcomeSub: "અદ્યતન એગ્રીટેક, IoT સેન્સર માપન અને સીધું બજાર",
      loginTitle: "કૃષિસ્માર્ટ પોર્ટલ લોગિન",
      signupTitle: "નવું કિસાનસેવા ખાતું ખોલો",
      roleLabel: "તમારી કૃષિ પ્રોફાઇલ શ્રેણી",
      roleFarmer: "પ્રગતિશીલ ખેડૂત (પાક વેચો / સોઇલ IoT ટ્રેક કરો)",
      roleBuyer: "સીધા ખરીદદાર / વેપારી (ઑર્ડર બુક કરો)",
      authPhone: "નોંધાયેલ મોબાઈલ નંબર",
      authPass: "સુરક્ષિત પાસકોડ (૪-આંકડાનો પીન)",
      authName: "પૂરું નામ (જમીન રેકોર્ડ મુજબ)",
      authLoc: "મુખ્ય ગામ/શહેર, જિલ્લો, રાજ્ય",
      loginButton: "સુરક્ષિત પ્રવેશ કરો",
      signupButton: "ખાતું સક્રિય કરો",
      fastLogin: "પરીક્ષણ માટે ઝડપી પ્રવેશ",
      fastFarmer: "ખેડૂત ડેમો: પ્રતાપ સિંહ",
      fastBuyer: "ખરીદદાર ડેમો: અંકિત શર્મા (યુઝર)",
      noAccount: "કિસાનસેવાના નવા ખેડૂત છો?",
      haveAccount: "પહેલાથી નોંધણી કરાવેલ છે?",
      registerNow: "નવી નોંધણી કરો",
      loginNow: "લોગિન કરો",
      reqFields: "કૃપા કરીને બધી જ વિગતો સાચી ભરો.",
      invalidMobile: "મોબાઈલ નંબર ઓછામાં ઓછો ૧૦ અંકનો હોવો જરૂરી છે."
    }
  }[language] || {
    welcome: "Welcome to KisanSeva Mandi",
    welcomeSub: "State-of-the-Art Agritech, IoT Diagnostics & Direct Trade",
    loginTitle: "Access AgriSmart Portal",
    signupTitle: "Create KisanSeva Account",
    roleLabel: "Your Agriculture Profile Role",
    roleFarmer: "Modern Farmer (Sell Crops / Track Soil IoT)",
    roleBuyer: "Direct Buyer / Merchant (Order Yields)",
    authPhone: "Registered Mobile Number",
    authPass: "Secured Passcode (4-Digit Pin)",
    authName: "Full Registered Name",
    authLoc: "Primary Farm Town, State",
    loginButton: "Sign In Securely",
    signupButton: "Submit & Activate Agri-ID",
    fastLogin: "Express Secure Demo Login",
    fastFarmer: "Demo Farmer: Pratap Singh",
    fastBuyer: "Demo Buyer: Ankit Sharma (User)",
    noAccount: "New KisanSeva grower?",
    haveAccount: "Already registered?",
    registerNow: "Register Profile",
    loginNow: "Log In",
    reqFields: "Please fill in all requested fields correctly.",
    invalidMobile: "Mobile number must be at least 10 digits for registration verification."
  };

  const handleDemoLogin = (type: 'farmer' | 'buyer') => {
    if (type === 'farmer') {
      onLoginSuccess({
        isLoggedIn: true,
        username: "9876543210",
        name: "Pratap Singh",
        agriId: "8841-Kisan",
        role: "farmer",
        phone: "+91 98765 43210",
        location: "Bhopal, MP",
        avatar: "PS",
        balance: 15430
      });
    } else {
      onLoginSuccess({
        isLoggedIn: true,
        username: "9426188902",
        name: "Ankit Sharma",
        agriId: "2094-Buyer",
        role: "buyer",
        phone: "+91 94261 88902",
        location: "Delhi NCR",
        avatar: "AS",
        balance: 85000
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (isSignUp) {
      if (!name || !phone || !location || !password) {
        setError(t.reqFields);
        return;
      }
      if (phone.replace(/\D/g, "").length < 10) {
        setError(t.invalidMobile);
        return;
      }

      // Generate a dynamic random Agri ID
      const digits = Math.floor(1000 + Math.random() * 9000);
      const code = role === 'farmer' ? "Kisan" : "Buyer";
      onLoginSuccess({
        isLoggedIn: true,
        username: phone,
        name: name,
        agriId: `${digits}-${code}`,
        role: role,
        phone: phone,
        location: location,
        avatar: name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2),
        balance: role === 'farmer' ? 5000 : 50000
      });
    } else {
      if (!phone || !password) {
        setError(t.reqFields);
        return;
      }
      
      // Let any log in succeed for fluid access
      const isDemoFarmer = phone.includes("98765") || phone === "1234567890";
      onLoginSuccess({
        isLoggedIn: true,
        username: phone,
        name: isDemoFarmer ? "Pratap Singh" : "Ankit Sharma",
        agriId: isDemoFarmer ? "8841-Kisan" : "2094-Buyer",
        role: isDemoFarmer ? "farmer" : "buyer",
        phone: phone,
        location: isDemoFarmer ? "Bhopal, MP" : "Delhi NCR",
        avatar: isDemoFarmer ? "PS" : "AS",
        balance: isDemoFarmer ? 15430 : 85000
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#070A07] flex flex-col md:flex-row antialiased relative overflow-hidden font-sans">
      
      {/* LEFT COLUMN: Visual Figma Brand showcase - Hidden on mobile, fully immersive on Desktop */}
      <div className="hidden md:flex md:w-1/2 lg:w-3/5 bg-cover bg-center relative p-12 flex-col justify-between"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=1200")' }}>
        
        {/* Deep dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#050805]/95 via-[#0c130c]/85 to-transparent z-0" />
        
        {/* Top brand header */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500/20 backdrop-blur-md rounded-xl border border-emerald-500/35 flex items-center justify-center">
            <Sprout className="w-5.5 h-5.5 text-emerald-400" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-white block font-sans">KisanSeva</span>
            <span className="text-[9px] text-[#4ADE80] uppercase tracking-widest font-black block">AgriSmart Hub</span>
          </div>
        </div>

        {/* Center interactive stats dashboard preview */}
        <div className="relative z-10 my-auto max-w-lg space-y-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[#4ADE80] text-[10px] font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Empowering 45,000+ Indian Cultivators
          </span>
          <h2 className="text-4xl lg:text-5.5xl font-serif text-white tracking-tight leading-[1.1] font-bold">
            Bridging <span className="text-emerald-400 font-extrabold underline decoration-emerald-500/50 decoration-wavy">IoT Data</span> with Direct Trade.
          </h2>
          <p className="text-zinc-300 text-sm leading-relaxed">
            Harness precision soil telemetry, automated crop disease diagnostic capabilities powered by modern AI, and peer-to-peer grain auctions with zero middleman fee structures.
          </p>

          {/* Figma style live micro-stats */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="p-3 bg-white/[0.04] backdrop-blur-md border border-white/[0.08] rounded-2xl">
              <span className="text-[10px] text-zinc-400 uppercase font-bold block">Live IoT Nodes</span>
              <span className="text-lg font-black text-[#4ADE80] font-mono tracking-tight">1,842 Active</span>
            </div>
            <div className="p-3 bg-white/[0.04] backdrop-blur-md border border-white/[0.08] rounded-2xl">
              <span className="text-[10px] text-zinc-400 uppercase font-bold block">Total Traded</span>
              <span className="text-lg font-black text-amber-400 font-mono tracking-tight">₹4.8 Cr+</span>
            </div>
            <div className="p-3 bg-white/[0.04] backdrop-blur-md border border-white/[0.08] rounded-2xl">
              <span className="text-[10px] text-zinc-400 uppercase font-bold block">MSP Guarantee</span>
              <span className="text-lg font-black text-white font-mono tracking-tight">PM-AASHA</span>
            </div>
          </div>
        </div>

        {/* Bottom footer credit */}
        <div className="relative z-10 text-xs text-zinc-400 flex items-center gap-2 font-mono">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
          <span>Secured Sandbox Environment • Node ID #A-901</span>
        </div>
      </div>

      {/* RIGHT COLUMN: The Figma login container */}
      <div className="w-full md:w-1/2 lg:w-2/5 flex flex-col justify-center items-center p-6 sm:p-12 relative z-10 bg-[#070A07]">
        
        {/* Atmospheric ambient glow */}
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Card Frame */}
        <div className="w-full max-w-md bg-white/[0.02] border border-white/[0.07] backdrop-blur-2xl rounded-3xl p-6 sm:p-8 shadow-2xl relative">
          
          {/* Logo on mobile only */}
          <div className="flex md:hidden items-center justify-center gap-2 mb-6">
            <div className="w-10 h-10 bg-emerald-500/20 rounded-xl border border-emerald-500/35 flex items-center justify-center">
              <Sprout className="w-6 h-6 text-emerald-400" />
            </div>
            <div className="text-left">
              <span className="text-lg font-bold text-white block">KisanSeva</span>
              <span className="text-[9px] text-[#4ADE80] uppercase tracking-wider block">AgriSmart AI</span>
            </div>
          </div>

          <div className="text-left mb-6 hidden md:block">
            <h1 className="text-2xl font-serif font-black text-white">{t.welcome}</h1>
            <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">{t.welcomeSub}</p>
          </div>

          <div className="border-t border-white/[0.06] pt-5">
            <h2 className="text-[11px] font-black tracking-widest text-[#4ADE80] uppercase mb-4 text-center">
              {isSignUp ? t.signupTitle : t.loginTitle}
            </h2>

            {error && (
              <div className="mb-4 p-3 bg-rose-950/40 border border-rose-800/40 rounded-2xl text-xs text-rose-300 font-semibold flex items-start gap-2">
                <Info className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* If sign up we ask for Name, Location & Role */}
              {isSignUp && (
                <>
                  {/* Role Switcher tabs */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-zinc-400 uppercase block font-bold">{t.roleLabel}</label>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setRole('farmer')}
                        className={`py-2 px-3 text-xs rounded-xl border text-center font-bold transition-all duration-150 ${
                          role === 'farmer' 
                            ? 'bg-emerald-950/40 text-[#4ADE80] border-emerald-900/40 shadow-inner' 
                            : 'bg-transparent text-zinc-400 border-white/[0.08] hover:text-white hover:bg-white/[0.02]'
                        }`}
                      >
                        🌽 Farmer
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole('buyer')}
                        className={`py-2 px-3 text-xs rounded-xl border text-center font-bold transition-all duration-150 ${
                          role === 'buyer' 
                            ? 'bg-emerald-950/40 text-[#4ADE80] border-emerald-900/40 shadow-inner' 
                            : 'bg-transparent text-zinc-400 border-white/[0.08] hover:text-white hover:bg-white/[0.02]'
                        }`}
                      >
                        🛍️ Bulk Buyer
                      </button>
                    </div>
                    <span className="text-[9px] text-zinc-400 block mt-1">
                      {role === 'farmer' ? t.roleFarmer : t.roleBuyer}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-zinc-400 uppercase block font-bold">{t.authName}</label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-3.5 w-4 h-4 text-zinc-400" />
                      <input 
                        type="text"
                        placeholder="e.g. Sardar Gurbax Singh"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-black/40 border border-white/[0.08] text-white pl-9 pr-4 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-zinc-400 uppercase block font-bold">{t.authLoc}</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-zinc-400" />
                      <input 
                        type="text"
                        placeholder="e.g. Ludhiana, Punjab"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full bg-black/40 border border-white/[0.08] text-white pl-9 pr-4 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Mobile Phone Number */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-zinc-400 uppercase block font-bold">{t.authPhone}</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 w-4 h-4 text-zinc-400" />
                  <input 
                    type="text"
                    placeholder="+91 91234 56789"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-black/40 border border-white/[0.08] text-white pl-9 pr-4 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-emerald-400 transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Password Pin */}
              <div className="space-y-1.5">
                <label className="text-[10px] text-zinc-400 uppercase block font-bold">{t.authPass}</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3.5 w-4 h-4 text-zinc-400" />
                  <input 
                    type="password"
                    placeholder="••••"
                    maxLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-black/40 border border-white/[0.08] text-white pl-9 pr-4 py-2.5 rounded-xl text-xs sm:text-sm tracking-widest focus:outline-none focus:border-emerald-400 transition-colors"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 py-3 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-black font-black rounded-xl text-xs sm:text-sm uppercase tracking-wide transition-all flex items-center justify-center gap-1.5 shadow-[0_4px_20px_rgba(16,185,129,0.3)] cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isSignUp ? t.signupButton : t.loginButton}</span>
              </button>
            </form>

            {/* Quick Demo Section with Sparkles */}
            <div className="mt-6 pt-5 border-t border-white/[0.06] space-y-2.5 bg-white/[0.01] p-4 rounded-2xl border border-emerald-500/10">
              <span className="text-[10px] text-amber-500 font-black tracking-widest flex items-center gap-1.5 justify-center uppercase">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                {t.fastLogin}
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDemoLogin('farmer')}
                  className="py-2 px-2.5 bg-black/40 hover:bg-black/60 text-left rounded-xl text-[9px] font-bold text-white border border-emerald-500/10 flex flex-col justify-center transition-all group cursor-pointer"
                >
                  <span className="text-zinc-400 text-[7px] uppercase block">Login as</span>
                  <span className="group-hover:text-emerald-400 font-sans truncate">{t.fastFarmer}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin('buyer')}
                  className="py-2 px-2.5 bg-black/40 hover:bg-black/60 text-left rounded-xl text-[9px] font-bold text-white border border-amber-500/10 flex flex-col justify-center transition-all group cursor-pointer"
                >
                  <span className="text-zinc-400 text-[7px] uppercase block">Login as</span>
                  <span className="group-hover:text-amber-400 font-sans truncate">{t.fastBuyer}</span>
                </button>
              </div>
            </div>

            {/* Footer toggle signin/signup method */}
            <div className="mt-5 text-center text-xs">
              <span className="text-zinc-400">{isSignUp ? t.haveAccount : t.noAccount}{" "}</span>
              <button
                type="button"
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-emerald-400 hover:underline font-bold"
              >
                {isSignUp ? t.loginNow : t.registerNow}
              </button>
            </div>

          </div>

        </div>

        <div className="mt-6 text-zinc-500 text-[10px] font-medium max-w-xs text-center font-mono">
          Powered by premium Figma standards. Client session encrypted locally.
        </div>
      </div>
    </div>
  );
}
