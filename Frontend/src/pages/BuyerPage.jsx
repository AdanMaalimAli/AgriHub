import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BuyerPage = () => {
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();

  const [listings, setListings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Local asynchronous management state lines
  const [isLoadingFeed, setIsLoadingFeed] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    const fetchLiveFeed = async () => {
      setIsLoadingFeed(true);
      try {
        const res = await fetch('http://localhost:5000/api/listings');
        const data = await res.json();
        if (res.ok) {
          setListings(Array.isArray(data) ? data : data.listings || []);
        }
      } catch (err) {
        console.error("Error connecting to inventory matrix: ", err.message);
      } finally {
        setIsLoadingFeed(false);
      }
    };
    fetchLiveFeed();
  }, []);

  // Handle intentional delay for logout tracking animation
  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      logoutUser();
      navigate('/');
    }, 1200); // 1.2-second professional delay window
  };

  const handleWhatsAppHandshake = (listing) => {
    const message = `Hello ${listing.sellerName}, I saw your listing for "${listing.title}" (KSh ${listing.price.toLocaleString()}) on AgriHub. I am interested in purchasing this asset.`;
    window.open(`https://wa.me/${listing.sellerPhone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const filteredListings = listings.filter(item => {
    const matchesSearch = item.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.location?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-emerald-500 selection:text-white">
      
      {/* Light Mode Premium Navigation Header */}
      <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div onClick={() => !isLoggingOut && navigate('/')} className={`flex items-center gap-3 ${isLoggingOut ? 'cursor-not-allowed' : 'cursor-pointer'} group`}>
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white px-3.5 py-2 rounded-xl font-black text-lg tracking-tight shadow-sm transition group-hover:scale-[0.98]">
              Agri<span className="text-emerald-200">Hub</span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg border border-emerald-200/60 hidden sm:inline-block">
              Buyer Portal
            </span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-bold text-slate-900">{user?.email}</span>
              <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-wider">Verified Buyer Node</span>
            </div>
            <button 
              onClick={handleLogout}
              disabled={isLoggingOut} 
              className={`text-xs font-bold px-5 py-2.5 rounded-xl transition active:scale-95 shadow-sm flex items-center gap-2 min-w-[95px] justify-center ${
                isLoggingOut 
                  ? "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none" 
                  : "bg-slate-950 text-white hover:bg-slate-800"
              }`}
            >
              {isLoggingOut ? (
                <>
                  <svg className="animate-spin h-3.5 w-3.5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>...</span>
                </>
              ) : (
                "Logout"
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Structural Core Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h1 className="text-2xl font-black text-slate-950 tracking-tight">Global Stock Ledger</h1>
          <p className="text-xs text-slate-500 mt-1 font-medium">Acquire fully authenticated live assets directly from verified local merchant pipelines.</p>
        </div>

        {/* Filters and Management Deck */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs mb-10 grid lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-5 relative">
            <input 
              type="text" 
              placeholder="Filter by breed, asset title, or location..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              disabled={isLoggingOut}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-600 pl-10 text-slate-900 placeholder:text-slate-400 transition disabled:opacity-50" 
            />
            <span className="absolute left-3.5 top-3.5 text-slate-400 text-sm select-none">🔍</span>
          </div>
          <div className="lg:col-span-7 flex flex-wrap gap-2">
            {['All', 'Cattle', 'Sheep & Goats', 'Poultry', 'Feeds'].map((cat) => (
              <button 
                key={cat} 
                onClick={() => setSelectedCategory(cat)} 
                disabled={isLoggingOut}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition ${
                  selectedCategory === cat 
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm' 
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 disabled:opacity-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Live Marketplace Feed Grid */}
        {isLoadingFeed ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-24 text-center flex flex-col items-center justify-center gap-3 shadow-xs">
            <svg className="animate-spin h-6 w-6 text-emerald-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-slate-500 text-xs font-mono">Syncing asset shares feed...</p>
          </div>
        ) : filteredListings.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing) => (
              <div key={listing._id} className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-sm transition">
                
                {/* Product Media Layout Canvas */}
                <div className="w-full h-52 bg-slate-100 relative overflow-hidden border-b border-slate-100">
                  {listing.imageUrl ? (
                    <img 
                      src={listing.imageUrl} 
                      alt={listing.title} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const fallback = e.target.nextSibling;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div 
                    className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-700" 
                    style={{ display: listing.imageUrl ? 'none' : 'flex' }}
                  >
                    <span className="text-3xl mb-1 select-none">🌾</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600/50">No Image Uploaded</span>
                  </div>
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-slate-800 text-[10px] uppercase tracking-widest font-black px-2.5 py-1.5 rounded-lg shadow-2xs border border-slate-200/50">
                    {listing.category}
                  </span>
                </div>

                {/* Card Payload Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-950 mb-1 leading-snug">{listing.title}</h3>
                    <div className="text-xs font-bold text-slate-400 mb-4 flex items-center gap-1">📍 {listing.location}</div>
                    
                    <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs mb-4">
                      <div>
                        <span className="text-slate-400 block text-[9px] font-bold uppercase tracking-wider mb-0.5">Metrics</span>
                        <span className="font-bold text-slate-800">{listing.weight}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[9px] font-bold uppercase tracking-wider mb-0.5">Maturity Age</span>
                        <span className="font-bold text-slate-800">{listing.age}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-xs text-slate-400 pt-2 border-t border-slate-50 font-medium">
                    Merchant Node: <span className="font-bold text-slate-700">{listing.sellerName}</span>
                  </div>
                </div>

                {/* Trade Execution Action Bar */}
                <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-lg font-black text-slate-950 tracking-tight">KSh {listing.price?.toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={() => handleWhatsAppHandshake(listing)}
                    disabled={isLoggingOut} 
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition shadow-xs hover:scale-[0.99] disabled:opacity-50"
                  >
                    💬 WhatsApp Trade
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 border-dashed p-16 text-center shadow-xs">
            <div className="text-3xl mb-2 select-none opacity-30">📦</div>
            <p className="text-slate-400 text-sm font-medium">No live stock listings found matching your parameters on the floor.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default BuyerPage;