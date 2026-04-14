import { User, Phone, Package, LogOut } from "lucide-react";
import type { BookingData } from "../AppShell";

interface Props {
  userName: string;
  userPhone: string;
  bookings: BookingData[];
}

const ProfileScreen = ({ userName, userPhone, bookings }: Props) => {
  return (
    <div className="px-5 pt-10 pb-6">
      {/* Avatar */}
      <div className="flex flex-col items-center mb-6">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-3">
          <User size={36} className="text-primary" />
        </div>
        <h2 className="text-lg font-bold text-foreground">{userName}</h2>
        <p className="text-sm text-muted-foreground flex items-center gap-1">
          <Phone size={14} /> +91 {userPhone}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: "Total", value: bookings.length + 3 },
          { label: "Active", value: bookings.length },
          { label: "Completed", value: 3 },
        ].map((s) => (
          <div key={s.label} className="bg-card rounded-2xl border border-border p-3 text-center">
            <p className="text-2xl font-bold text-foreground">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Past bookings */}
      <h3 className="font-semibold text-foreground mb-3">Recent Bookings</h3>
      <div className="flex flex-col gap-2 mb-6">
        {bookings.length > 0 ? (
          bookings.map((b, i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
              <Package size={18} className="text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{b.serviceType}</p>
                <p className="text-xs text-muted-foreground">{b.pickupLocation || "N/A"} → {b.dropLocation || "N/A"}</p>
              </div>
              <span className="text-xs font-medium text-primary">₹{b.estimatedPrice.toLocaleString()}</span>
            </div>
          ))
        ) : null}
        {/* Mock past bookings */}
        {[
          { type: "Fish Transport", from: "Mumbai", to: "Pune", price: 3200 },
          { type: "Home Shifting", from: "Delhi", to: "Noida", price: 8500 },
          { type: "Logistics Transport", from: "Chennai", to: "Bangalore", price: 5600 },
        ].map((b, i) => (
          <div key={`mock-${i}`} className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
            <Package size={18} className="text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{b.type}</p>
              <p className="text-xs text-muted-foreground">{b.from} → {b.to}</p>
            </div>
            <span className="text-xs font-medium text-muted-foreground">₹{b.price.toLocaleString()}</span>
          </div>
        ))}
      </div>

      <button className="w-full py-3 bg-destructive/10 text-destructive font-semibold rounded-xl text-sm flex items-center justify-center gap-2">
        <LogOut size={16} /> Logout
      </button>
    </div>
  );
};

export default ProfileScreen;
