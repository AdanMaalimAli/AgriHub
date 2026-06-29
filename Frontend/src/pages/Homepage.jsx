import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // <--- Import Router Navigation Hook

const Homepage = () => {
  const navigate = useNavigate(); // <--- Initialize Navigation

  const [marketTrends] = useState([
    { item: "Beef Cattle (per kg)", price: "KSh 450", change: "+1.2%" },
    { item: "Dairy Cows (Friesian)", price: "KSh 180,000", change: "-0.5%" },
    { item: "Broiler Poultry (x100)", price: "KSh 32,000", change: "+2.1%" },
    { item: "Alfalfa Hay (Bale)", price: "KSh 350", change: "0.0%" }
  ]);

  const categories = [
    { name: "Cattle & Oxen", count: "1,240 Listed", icon: "🐄", desc: "Brahman, Angus, Holstein, and local breeds." },
    { name: "Sheep & Goats", count: "890 Listed", icon: "🐐", desc: "Boer goats, Dorper sheep, high-yield meat & milk." },
    { name: "Poultry & Birds", count: "3,110 Listed", icon: "🐓", desc: "Layers, broilers, day-old chicks, and organic eggs." },
    { name: "Feeds & Supplements", count: "450 Listed", icon: "🌾", desc: "Silage, hay, mineral licks, and high-protein feeds." },
  ];

  const featuredListings = [
    { 
      id: 1, 
      title: "Purebred Brahman Bull", 
      weight: "720 kg", 
      price: "KSh 250,000", 
      location: "Nakuru", 
      age: "24 Months", 
      seller: "Oakridge Farm (Verified)",
      image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=600&q=80"
    },
    { 
      id: 2, 
      title: "High-Yield Holstein Dairy Cows", 
      weight: "550 kg avg", 
      price: "KSh 180,000", 
      location: "Meru", 
      age: "18 Months", 
      seller: "GreenPastures Ltd",
      image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80"
    },
    { 
      id: 3, 
      title: "Boer Breeding Goats (Batch of 5)", 
      weight: "45 kg avg", 
      price: "KSh 95,000", 
      location: "Naivasha", 
      age: "8 Months", 
      seller: "Veld Livestock",
      image: "https://imgs.search.brave.com/s79uoBanO26wiR3s1_bQUUQBtOagJjRINBfA_0vwLJ0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9lbGxp/bmdlcmJvZXJnb2F0/cy5jb20vd3AtY29u/dGVudC91cGxvYWRz/LzIwMjQvMTAvZ29h/dC0zMi5qcGVn"
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-emerald-500 selection:text-white">
      
      {/* Live Market Ticker */}
      <div className="bg-slate-950 text-slate-300 text-xs py-2.5 px-4 border-b border-slate-900 overflow-hidden select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 whitespace-nowrap">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-bold text-slate-400 tracking-widest uppercase text-[10px]">Live Market Index:</span>
          </div>
          <div className="w-full sm:w-auto flex gap-6 overflow-x-auto no-scrollbar pb-1 sm:pb-0 scroll-smooth">
            {marketTrends.map((trend, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-800/60 px-2.5 py-1 rounded-md text-[11px]">
                <span className="text-slate-400 font-medium">{trend.item}:</span>
                <span className="font-semibold text-slate-100">{trend.price}</span>
                <span className={`font-mono text-[10px] font-bold ${trend.change.startsWith('+') ? "text-emerald-400" : trend.change.startsWith('-') ? "text-rose-400" : "text-slate-500"}`}>
                  {trend.change}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Enterprise Header / Navigation */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div onClick={() => navigate('/')} className="flex items-center gap-3 cursor-pointer group">
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white px-3.5 py-2 rounded-xl font-black text-xl tracking-tight shadow-md shadow-emerald-600/10 transition group-hover:scale-[0.98]">
              Agri<span className="text-emerald-200 font-extrabold">Hub</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-700 px-2 py-1 rounded-lg border border-emerald-200/60 hidden sm:inline-block">
              Exchange
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 font-semibold text-slate-600 text-sm">
            <a href="#categories" className="hover:text-emerald-600 transition-colors">Browse Sectors</a>
            <a href="#listings" className="hover:text-emerald-600 transition-colors">Featured Stock</a>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/register')} 
              className="text-slate-600 font-bold hover:text-slate-900 px-4 py-2 rounded-xl transition text-sm"
            >
              Sign In
            </button>
            <button 
              onClick={() => navigate('/register')}
              className="bg-slate-950 text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-slate-800 transition active:scale-95 shadow-sm shadow-slate-950/10"
            >
              Register Account
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Layout */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200/60 py-16 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-7 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-slate-50 rounded-full p-1 pr-4 mb-6 border border-slate-200/80 shadow-xs">
              <span className="bg-emerald-600 text-white text-[10px] font-black tracking-wider px-2.5 py-1 rounded-full uppercase">Live Matrix</span>
              <span className="text-xs font-semibold text-slate-600">Instant direct WhatsApp trade routes open</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.05] mb-6">
              The professional <br className="hidden sm:inline" />
              clearinghouse for <span className="text-emerald-600 bg-emerald-50/50 px-2 rounded-xl border border-emerald-100/60">livestock trade</span>.
            </h1>
            
            <p className="text-base sm:text-lg text-slate-500 mb-8 leading-relaxed font-medium">
              Skip traditional predatory middleman costs. Connect directly with thoroughly verified commercial farmers and independent breeders across Kenya via authenticated pipelines.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 mb-12">
              <button 
                onClick={() => navigate('/register')}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-7 py-4 rounded-xl transition shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 group active:scale-98"
              >
                Access Buyer Marketplace <span className="group-hover:translate-x-0.5 transition-transform">→</span>
              </button>
              <button 
                onClick={() => navigate('/register')}
                className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 font-bold text-sm px-7 py-4 rounded-xl transition shadow-xs active:scale-98"
              >
                Open Seller Dashboard
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200/80">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">KSh 5M+</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Trading Volume</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">1,200+</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Verified Farmers</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">99.4%</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Match Rate</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-2 bg-gradient-to-tr from-emerald-100 to-teal-50 rounded-[2.5rem] transform rotate-2 opacity-70 blur-xs -z-10"></div>
            <div className="bg-slate-950 rounded-3xl p-6 shadow-2xl border border-slate-800 text-slate-100">
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></div>
                  <span className="font-bold text-xs uppercase tracking-widest text-slate-400">Exchange Activity Desk</span>
                </div>
                <span className="text-[10px] text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-lg font-bold border border-emerald-900/60">
                  Real-time feed
                </span>
              </div>
              <div className="space-y-3.5">
                <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex justify-between items-center gap-4">
                  <div>
                    <p className="font-semibold text-sm text-slate-100">🚜 Seller ID #9021 listed 12 Dairy Heifers</p>
                    <p className="text-slate-500 text-[10px] mt-1 font-medium">2 mins ago • Meru District</p>
                  </div>
                  <span className="text-emerald-400 font-mono font-bold text-sm whitespace-nowrap">KSh 180k</span>
                </div>
                <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex justify-between items-center gap-4">
                  <div>
                    <p className="font-semibold text-sm text-slate-100">📱 WhatsApp callback routed for Brahman Bull</p>
                    <p className="text-slate-500 text-[10px] mt-1 font-medium">5 mins ago • Buyer from Nakuru</p>
                  </div>
                  <span className="bg-emerald-950 text-emerald-400 font-bold border border-emerald-900/50 px-2.5 py-0.5 rounded-lg text-[10px] tracking-wide uppercase">Connected</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Market Segments Section */}
      <section id="categories" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/50">Market Segments</span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight mt-4">
            Comprehensive Coverage Across All Agricultural Classes
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200/70 shadow-xs hover:shadow-lg hover:border-slate-300 hover:scale-[1.01] transition-all duration-200 group flex flex-col justify-between">
              <div>
                <div className="text-2xl mb-5 bg-slate-50 group-hover:bg-emerald-50/50 group-hover:border-emerald-100 w-12 h-12 rounded-xl flex items-center justify-center border border-slate-100 transition-colors">{cat.icon}</div>
                <h3 className="font-bold text-base text-slate-950 mb-1 group-hover:text-emerald-700 transition-colors">{cat.name}</h3>
                <p className="text-[11px] font-mono font-bold text-emerald-600 bg-emerald-50/60 inline-block px-2 py-0.5 rounded-md mb-3">{cat.count}</p>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">{cat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Stock Section */}
      <section id="listings" className="py-20 border-t border-slate-200/60 bg-slate-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200/50">Verified Assets</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight mt-4">
              Featured Livestock on the Floor
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredListings.map((listing) => (
              <div key={listing.id} className="bg-white rounded-2xl border border-slate-200/70 shadow-xs overflow-hidden flex flex-col hover:shadow-md transition">
                <div className="w-full h-48 bg-slate-900 relative overflow-hidden border-b border-slate-100">
                  {listing.image ? (
                    <img 
                      src={listing.image} 
                      alt={listing.title} 
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950 text-center p-6 select-none">
                      <span className="text-4xl mb-2 opacity-80">📈</span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Premium Stock Listing</span>
                    </div>
                  )}
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-slate-800 text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded border border-slate-200 shadow-xs">
                    {listing.location}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-slate-400 font-bold mb-1 uppercase tracking-wider">{listing.seller}</div>
                    <h3 className="font-bold text-lg text-slate-950 leading-snug mb-3">{listing.title}</h3>
                    
                    <div className="grid grid-cols-2 gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs font-medium mb-4">
                      <div><span className="text-slate-400 block text-[9px] font-bold uppercase tracking-wider">Metrics</span><span className="text-slate-800 font-semibold">{listing.weight}</span></div>
                      <div><span className="text-slate-400 block text-[9px] font-bold uppercase tracking-wider">Maturity Age</span><span className="text-slate-800 font-semibold">{listing.age}</span></div>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xl font-black text-slate-950 tracking-tight">{listing.price}</span>
                    <button onClick={() => navigate('/register')} className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-3.5 py-2 rounded-lg transition">View Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Footer */}
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-slate-900 font-sans antialiased">
      <div className="max-w-7xl mx-auto">
        
        {/* Upper Content Deck: Multi-Column Operational Directories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-slate-900">
          
          {/* Brand Profile Column */}
          <div className="col-span-2 md:col-span-1 flex flex-col gap-3">
            <div className="text-white font-black text-lg tracking-tight">
              Agri<span className="text-emerald-500">Hub</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-xs font-medium">
              The premier institutional clearing floor for primary agricultural assets and verified livestock inventory across regional trade sectors.
            </p>
          </div>

          {/* Directory Column 1 */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Market Sectors</span>
            <div className="flex flex-col gap-2 text-xs font-medium">
              <a href="#categories" className="hover:text-white text-slate-400 transition">Live Cattle Registers</a>
              <a href="#categories" className="hover:text-white text-slate-400 transition">Small Ruminant Indices</a>
              <a href="#categories" className="hover:text-white text-slate-400 transition">Poultry & Avian Lots</a>
              <a href="#categories" className="hover:text-white text-slate-400 transition">Commercial Feeds & Forage</a>
            </div>
          </div>

          {/* Directory Column 2 */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Platform Resources</span>
            <div className="flex flex-col gap-2 text-xs font-medium">
              <a href="/register" className="hover:text-white text-slate-400 transition">Merchant Portal Registration</a>
              <a href="/register" className="hover:text-white text-slate-400 transition">Sourcing Node Access</a>
              <a href="#listings" className="hover:text-white text-slate-400 transition">Global Spot Ledger</a>
              <a href="#" className="hover:text-white text-slate-400 transition">API Documentation</a>
            </div>
          </div>

          {/* Directory Column 3 */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Regulatory & Trust</span>
            <div className="flex flex-col gap-2 text-xs font-medium">
              <a href="#" className="hover:text-white text-slate-400 transition">Verification Framework</a>
              <a href="#" className="hover:text-white text-slate-400 transition">Terms of Settlement</a>
              <a href="#" className="hover:text-white text-slate-400 transition">Data Protection Protocol</a>
              <a href="#" className="hover:text-white text-slate-400 transition">System Status Ledger</a>
            </div>
          </div>

        </div>

        {/* Lower Content Deck: Copyright, Attributions, and Clearances */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] font-medium tracking-wide text-slate-500">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left">
            <p>© 2026 AgriHub Global Trading Network. All commercial indexes cleared locally.</p>
            <span className="hidden md:inline text-slate-800">|</span>
            <span className="font-mono text-[10px] text-slate-600 bg-slate-900/40 px-2 py-0.5 rounded border border-slate-900">
              NODE STATUS: OPERATIONAL
            </span>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300 transition">Privacy Operations</a>
            <a href="#" className="hover:text-slate-300 transition">Legal Disclosure</a>
            <a href="#" className="hover:text-slate-300 transition">Security Audits</a>
          </div>
        </div>

      </div>
    </footer>
    </div>
  );
};

export default Homepage;