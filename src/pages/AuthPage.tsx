import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { ShoppingCart } from 'lucide-react';
import { doc, setDoc, getDoc } from 'firebase/firestore';

export default function AuthPage() {
  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      // Setup user profile dynamically if new
      if (user) {
        const userRef = doc(db, 'users', user.uid);
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) {
          await setDoc(userRef, {
            uid: user.uid,
            name: user.displayName || 'Vendor',
            role: 'vendor',
            location: 'Unknown'
          });
        }
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-slate-800 font-sans">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 shadow-sm space-y-8 text-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center border border-blue-100">
            <ShoppingCart className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">SmartVendor AI</h1>
            <p className="text-slate-500 text-sm mt-1">Retail intelligence for vendors</p>
          </div>
        </div>

        <button 
          onClick={handleGoogleLogin}
          className="w-full py-3 px-4 bg-white border border-slate-300 rounded-xl shadow-sm text-slate-700 font-medium hover:bg-slate-50 flex items-center justify-center gap-2 transition-colors"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
          Sign in with Google
        </button>

        <p className="text-xs text-slate-400">
          SmartVendor AI securely stores your profile to personalize sourcing and group buy deals.
        </p>
      </div>
    </div>
  );
}
