import { useState } from "react";
import { Truck, Eye, EyeOff } from "lucide-react";

interface Props {
  onLogin: (name: string, phone: string) => void;
}

const LoginScreen = ({ onLogin }: Props) => {
  const [isSignup, setIsSignup] = useState(false);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(name || "User", phone || "9876543210");
  };

  return (
    <div className="flex flex-col min-h-full px-6 pt-16 pb-8">
      {/* Logo */}
      <div className="flex flex-col items-center mb-10">
        <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center mb-4 shadow-lg">
          <Truck size={40} className="text-primary-foreground" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">AK Transport</h1>
        <p className="text-sm text-muted-foreground mt-1">Services</p>
      </div>

      {/* Tab toggle */}
      <div className="flex bg-muted rounded-xl p-1 mb-6">
        <button
          onClick={() => setIsSignup(false)}
          className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
            !isSignup ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
          }`}
        >
          Login
        </button>
        <button
          onClick={() => setIsSignup(true)}
          className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
            isSignup ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"
          }`}
        >
          Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {isSignup && (
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        )}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Mobile Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Password / OTP</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password or OTP"
              className="w-full px-4 py-3 rounded-xl bg-muted border-0 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-primary text-primary-foreground font-semibold rounded-xl mt-2 active:scale-[0.98] transition-transform shadow-lg shadow-primary/25"
        >
          {isSignup ? "Create Account" : "Login"}
        </button>
      </form>

      <p className="text-center text-xs text-muted-foreground mt-6">
        By continuing, you agree to our Terms & Privacy Policy
      </p>
    </div>
  );
};

export default LoginScreen;
