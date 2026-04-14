import { Truck, Home as HomeIcon, PawPrint, Apple, Fish, Package } from "lucide-react";
import type { Screen } from "../AppShell";

interface Props {
  userName: string;
  onNavigate: (screen: Screen) => void;
}

const services = [
  { icon: Truck, label: "Logistics Transport", color: "24 95% 53%" },
  { icon: HomeIcon, label: "Home Shifting", color: "210 100% 52%" },
  { icon: PawPrint, label: "Pet Transport", color: "142 71% 45%" },
  { icon: Apple, label: "Fruits & Vegetables", color: "38 92% 50%" },
  { icon: Fish, label: "Fish Transport", color: "200 80% 50%" },
  { icon: Package, label: "General Cargo", color: "280 60% 55%" },
];

const HomeScreen = ({ userName, onNavigate }: Props) => {
  return (
    <div className="px-5 pt-12 pb-6">
      {/* Header */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">Welcome back,</p>
        <h1 className="text-2xl font-bold text-foreground">{userName} 👋</h1>
      </div>

      {/* Banner */}
      <div className="bg-primary rounded-2xl p-5 mb-6 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-primary-foreground font-bold text-lg mb-1">Fast & Reliable</h2>
          <p className="text-primary-foreground/80 text-sm mb-4">Transport services across India</p>
          <button
            onClick={() => onNavigate("booking")}
            className="bg-card text-foreground font-semibold text-sm px-5 py-2.5 rounded-xl active:scale-95 transition-transform"
          >
            Book Now
          </button>
        </div>
        <Truck size={80} className="absolute right-4 bottom-3 text-primary-foreground/15" />
      </div>

      {/* Services */}
      <h3 className="font-semibold text-foreground mb-3">Our Services</h3>
      <div className="grid grid-cols-3 gap-3 mb-6">
        {services.map((s) => (
          <button
            key={s.label}
            onClick={() => onNavigate("booking")}
            className="flex flex-col items-center gap-2 p-4 bg-card rounded-2xl border border-border hover:border-primary/30 active:scale-95 transition-all shadow-sm"
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `hsl(${s.color} / 0.12)` }}
            >
              <s.icon size={22} style={{ color: `hsl(${s.color})` }} />
            </div>
            <span className="text-[11px] font-medium text-foreground text-center leading-tight">{s.label}</span>
          </button>
        ))}
      </div>

      {/* Recent activity */}
      <h3 className="font-semibold text-foreground mb-3">Quick Actions</h3>
      <div className="flex gap-3">
        <button
          onClick={() => onNavigate("booking")}
          className="flex-1 py-3.5 bg-primary text-primary-foreground font-semibold rounded-xl active:scale-[0.98] transition-transform text-sm shadow-md shadow-primary/20"
        >
          New Booking
        </button>
        <button
          onClick={() => onNavigate("profile")}
          className="flex-1 py-3.5 bg-muted text-foreground font-semibold rounded-xl active:scale-[0.98] transition-transform text-sm"
        >
          My Bookings
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;
