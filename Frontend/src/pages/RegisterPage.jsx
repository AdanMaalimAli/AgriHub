import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { loginUser, registerUser } = useAuth();

  const [isLoginView, setIsLoginView] = useState(true);
  const [role, setRole] = useState('buyer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  
  // Local asynchronous loading state
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Please fill out all credentials.");

    let result;
    setIsLoading(true); // Open structural spinner barrier

    try {
      // Start both the API request and an intentional 1.5-second artificial delay simultaneously
      const delayPromise = new Promise((resolve) => setTimeout(resolve, 1500));
      
      let apiPromise;
      if (isLoginView) {
        apiPromise = loginUser(email, password, role);
      } else {
        if (!phone) {
          setIsLoading(false);
          return alert("Phone number is required for direct WhatsApp handshakes.");
        }
        apiPromise = registerUser({ email, password, role, phone });
      }

      // Wait for BOTH actions to successfully resolve (ensures loading is never too fast)
      const [authResult] = await Promise.all([apiPromise, delayPromise]);
      result = authResult;

      if (result && result.success) {
        if (role === 'buyer') navigate('/buyer');
        else navigate('/seller');
      } else {
        alert(result ? result.message : "Authentication pipeline failure.");
      }
    } catch (error) {
      console.error("Auth submission boundary error:", error);
      alert("An unexpected network error occurred.");
    } finally {
      setIsLoading(false); // Gracefully teardown loading barrier if submission fails
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      
      {/* Maximum Container Wrap for clean positioning alignment */}
      <div className="max-w-md w-full mb-4">
        <button
          type="button"
          disabled={isLoading}
          onClick={() => navigate('/')}
          className={`flex items-center gap-1.5 text-xs font-bold text-slate-400 transition bg-transparent border-0 cursor-pointer p-1 rounded-lg ${
            isLoading 
              ? "opacity-40 cursor-not-allowed" 
              : role === 'buyer' 
                ? "hover:text-emerald-600" 
                : "hover:text-slate-900"
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back to Home
        </button>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 max-w-md w-full">
        <div className="text-center mb-6">
          <div className="bg-emerald-600 text-white w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl mx-auto mb-3 shadow-md select-none">🌱</div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">{isLoginView ? "Access Your Account" : "Join the Marketplace"}</h2>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl mb-6 text-xs font-bold border border-slate-200/60">
          <button type="button" disabled={isLoading} onClick={() => setRole('buyer')} className={`py-2.5 rounded-lg transition ${role === 'buyer' ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500 disabled:opacity-50"}`}>Sourcing Buyer</button>
          <button type="button" disabled={isLoading} onClick={() => setRole('seller')} className={`py-2.5 rounded-lg transition ${role === 'seller' ? "bg-slate-900 text-white shadow-sm" : "text-slate-500 disabled:opacity-50"}`}>Commercial Seller</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={isLoading} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-600 transition disabled:opacity-60" />
          </div>

          {!isLoginView && (
            <div>
              <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">WhatsApp Phone Number</label>
              <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g., 254712345678" disabled={isLoading} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-600 transition disabled:opacity-60" />
            </div>
          )}

          <div>
            <label className="block text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required disabled={isLoading} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-emerald-600 transition disabled:opacity-60" />
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className={`w-full text-white font-bold p-3.5 rounded-xl transition text-sm shadow-md mt-2 flex items-center justify-center gap-2.5 min-h-[52px] ${
              isLoading 
                ? "bg-slate-400 cursor-not-allowed shadow-none" 
                : role === 'buyer' 
                  ? "bg-emerald-600 hover:bg-emerald-700" 
                  : "bg-slate-900 hover:bg-slate-800"
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className="tracking-wide">Verifying Credentials...</span>
              </>
            ) : (
              <span>{isLoginView ? "Authenticate & Sign In" : "Complete Registration"}</span>
            )}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 text-center">
          <button type="button" disabled={isLoading} onClick={() => setIsLoginView(!isLoginView)} className="text-xs font-bold text-emerald-600 hover:text-emerald-700 transition underline disabled:opacity-40 bg-transparent border-0 cursor-pointer">
            {isLoginView ? "Don't have an account? Sign Up" : "Already registered? Log In"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;