import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SellerPage = () => {
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Cattle');
  const [weight, setWeight] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [age, setAge] = useState('');
  const [imageFile, setImageFile] = useState(null); 
  const [imagePreview, setImagePreview] = useState(null); 
  const [myListings, setMyListings] = useState([]);
  
  const [isPublishing, setIsPublishing] = useState(false);
  const [isLoadingFloor, setIsLoadingFloor] = useState(false);
  
  // State tracking the logout transition delay
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const fetchAllListings = async () => {
    setIsLoadingFloor(true);
    try {
      const res = await fetch('http://localhost:5000/api/listings');
      const data = await res.json();
      if (res.ok && user) {
        const listArray = Array.isArray(data) ? data : data.listings || [];
        const personalAssets = listArray.filter(item => item.sellerId === user.id);
        setMyListings(personalAssets);
      }
    } catch (err) {
      console.error("Failed to query central stock data: ", err.message);
    } finally {
      setIsLoadingFloor(false);
    }
  };

  useEffect(() => {
    if (user) fetchAllListings();
  }, [user]);

  // Handle intentional delay for logout tracking animation
  const handleLogout = () => {
    setIsLoggingOut(true);
    setTimeout(() => {
      logoutUser();
      navigate('/');
    }, 1200); // 1.2-second professional delay window
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleCreateListing = async (e) => {
    e.preventDefault();
    if (!title || !price || !weight || !location) return alert("Please fill out core inventory fields.");
    if (!user) return alert("Session completely missing. Re-authenticate.");

    setIsPublishing(true);

    const formData = new FormData();
    formData.append('title', title);
    formData.append('category', category);
    formData.append('weight', weight);
    formData.append('price', price);
    formData.append('location', location);
    formData.append('age', age || "N/A");
    formData.append('sellerId', user.id);
    formData.append('sellerName', user.email.split('@')[0]);
    formData.append('sellerPhone', user.phone);
    
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      const delayPromise = new Promise((resolve) => setTimeout(resolve, 1200));
      const apiPromise = fetch('http://localhost:5000/api/listings', {
        method: 'POST',
        body: formData
      });

      const [res] = await Promise.all([apiPromise, delayPromise]);

      if (res.ok) {
        setTitle(''); setWeight(''); setPrice(''); setLocation(''); setAge(''); setImageFile(null); setImagePreview(null);
        if (document.getElementById('fileInput')) {
          document.getElementById('fileInput').value = "";
        }
        fetchAllListings(); 
      } else {
        const errorData = await res.json();
        alert(errorData.error || "Failed to create listing.");
      }
    } catch (err) {
      alert("Network transmission fail-stop error.");
    } finally {
      setIsPublishing(false);
    }
  };

  const handleDeleteListing = async (id) => {
    if (!confirm("Are you sure you want to remove this listing from the live floor registers?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/listings/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setMyListings(myListings.filter(item => item._id !== id));
      } else {
        alert("Failed to delete stock from cloud registers.");
      }
    } catch (err) {
      alert("Network termination event.");
    }
  };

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
              Commercial Console
            </span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-bold text-slate-900">{user?.email}</span>
              <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-wider">Verified Merchant Node</span>
            </div>
            <button 
              onClick={handleLogout}
              disabled={isLoggingOut || isPublishing} 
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

      {/* Main Container Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form Panel */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 sticky top-28 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-emerald-500 to-teal-500"></div>
            
            <h2 className="text-lg font-black text-slate-950 tracking-tight flex items-center gap-2">
              <span>📝</span> Register Inventory Asset
            </h2>
            <p className="text-xs text-slate-500 mt-1 font-medium mb-6">Deploy assets with verifiable photo proofs straight to the retail trading floors.</p>
            
            <form onSubmit={handleCreateListing} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Asset Corporate Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required disabled={isPublishing || isLoggingOut} placeholder="e.g., Purebred Brahman Breeding Bull" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-600 text-slate-900 placeholder:text-slate-400 disabled:opacity-50 transition" />
              </div>
              
              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Upload Stock Image File</label>
                <div className="space-y-3">
                  <input 
                    id="fileInput"
                    type="file" 
                    accept="image/*"
                    onChange={handleImageChange} 
                    disabled={isPublishing || isLoggingOut}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs focus:outline-none focus:border-emerald-600 text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-slate-200 file:text-slate-700 hover:file:bg-slate-300 cursor-pointer disabled:opacity-50" 
                  />
                  {imagePreview && (
                    <div className="relative rounded-xl overflow-hidden h-28 border border-slate-200 bg-slate-100 group">
                      <img src={imagePreview} alt="Preview payload" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} disabled={isPublishing || isLoggingOut} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-600 text-slate-900 disabled:opacity-50">
                    <option value="Cattle">Cattle</option>
                    <option value="Sheep & Goats">Sheep & Goats</option>
                    <option value="Poultry">Poultry</option>
                    <option value="Feeds">Feeds</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Mass Metric</label>
                  <input type="text" value={weight} onChange={(e) => setWeight(e.target.value)} required disabled={isPublishing || isLoggingOut} placeholder="e.g., 720 kg" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-600 text-slate-900 placeholder:text-slate-400 disabled:opacity-50 transition" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Price (KSh)</label>
                  <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required disabled={isPublishing || isLoggingOut} placeholder="e.g., 250000" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-600 text-slate-900 placeholder:text-slate-400 disabled:opacity-50 transition" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Maturity Age</label>
                  <input type="text" value={age} onChange={(e) => setAge(e.target.value)} disabled={isPublishing || isLoggingOut} placeholder="e.g., 24 Months" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-600 text-slate-900 placeholder:text-slate-400 disabled:opacity-50 transition" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 mb-1.5 uppercase tracking-wider">Physical Origin / Location</label>
                <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required disabled={isPublishing || isLoggingOut} placeholder="e.g., Nakuru County" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-600 text-slate-900 placeholder:text-slate-400 disabled:opacity-50 transition" />
              </div>

              <button 
                type="submit" 
                disabled={isPublishing || isLoggingOut}
                className={`w-full text-white font-bold p-3.5 rounded-xl transition text-sm shadow-md mt-4 flex items-center justify-center gap-2.5 min-h-[50px] ${
                  isPublishing || isLoggingOut
                    ? "bg-slate-300 text-slate-500 cursor-not-allowed shadow-none" 
                    : "bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/10 hover:scale-[0.99]"
                }`}
              >
                {isPublishing ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-emerald-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-slate-700">Uploading Genetic Payload...</span>
                  </>
                ) : (
                  <span>Publish Asset Listing</span>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Right Active Shares Panel */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-950 tracking-tight">Active Floor Shares</h2>
              <p className="text-xs text-slate-500 mt-0.5">Your items currently visible to verified commercial buyers across the network.</p>
            </div>
            <span className="text-[10px] font-mono font-black px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-600 shadow-2xs">
              COUNT: {myListings.length}
            </span>
          </div>

          <div className="space-y-4">
            {isLoadingFloor ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-3 shadow-xs">
                <svg className="animate-spin h-6 w-6 text-emerald-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-slate-500 text-xs font-mono">Syncing database arrays...</p>
              </div>
            ) : myListings.length > 0 ? (
              myListings.map((item) => (
                <div key={item._id} className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition shadow-xs">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 flex-shrink-0 flex items-center justify-center">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-2xl select-none opacity-40">🐄</span>
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[9px] font-bold tracking-wider uppercase bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded text-emerald-700">
                          {item.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">
                          📍 {item.location}
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-slate-950 leading-snug">{item.title}</h3>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium">
                        Payload: <span className="text-slate-800 font-semibold">{item.weight}</span> • Age: <span className="text-slate-800">{item.age}</span>
                      </p>
                    </div>
                  </div>
                  <div className="text-left sm:text-right flex sm:flex-col justify-between sm:justify-center items-center sm:items-end border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                    <span className="text-lg font-black text-slate-950 tracking-tight">KSh {item.price?.toLocaleString()}</span>
                    <button 
                      onClick={() => handleDeleteListing(item._id)} 
                      disabled={isLoggingOut}
                      className="text-xs text-rose-600 hover:text-rose-700 font-bold underline transition sm:mt-2.5 disabled:opacity-40"
                    >
                      De-list Asset
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white border border-slate-200 border-dashed rounded-2xl p-12 text-center shadow-xs">
                <div className="text-3xl mb-2 select-none opacity-30">📦</div>
                <p className="text-slate-400 text-sm font-medium">You have no active corporate assets logged onto the exchange floor.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SellerPage;