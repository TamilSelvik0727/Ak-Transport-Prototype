import { CheckCircle2, Clock } from "lucide-react";
import type { BookingData, Screen } from "../AppShell";

interface Props {
  booking: BookingData | null;
  onNavigate: (screen: Screen) => void;
}

const BookingSummaryScreen = ({ booking, onNavigate }: Props) => {
  if (!booking) return null;

  const rows = [
    ["Service", booking.serviceType],
    ["Pickup", booking.pickupLocation || "—"],
    ["Drop", booking.dropLocation || "—"],
    ["Weight", booking.weight ? `${booking.weight} KG` : "—"],
    ["Load Type", booking.loadType],
    ["Pickup Date", booking.pickupDate || "—"],
    ["Deadline", booking.deliveryDeadline || "—"],
    ["Urgency", booking.urgency],
  ];

  return (
    <div className="px-5 pt-10 pb-6">
      <div className="flex flex-col items-center mb-6">
        <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-3">
          <CheckCircle2 size={32} className="text-primary" />
        </div>
        <h1 className="text-xl font-bold text-foreground">Booking Submitted!</h1>
        <p className="text-sm text-muted-foreground mt-1">Your request is being reviewed</p>
      </div>

      {/* Details card */}
      <div className="bg-card rounded-2xl border border-border p-4 mb-4 shadow-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between py-2.5 border-b border-border last:border-0">
            <span className="text-xs text-muted-foreground">{label}</span>
            <span className="text-sm font-medium text-foreground">{value}</span>
          </div>
        ))}
        {booking.notes && (
          <div className="pt-2.5">
            <span className="text-xs text-muted-foreground">Notes</span>
            <p className="text-sm text-foreground mt-1">{booking.notes}</p>
          </div>
        )}
      </div>

      {/* Price */}
      <div className="bg-accent rounded-2xl p-4 text-center mb-4">
        <p className="text-xs text-accent-foreground/70 mb-1">Estimated Price</p>
        <p className="text-3xl font-bold text-accent-foreground">₹{booking.estimatedPrice.toLocaleString()}</p>
      </div>

      {/* Status */}
      <div className="flex items-center gap-2 bg-warning/10 rounded-xl px-4 py-3 mb-6">
        <Clock size={18} className="text-warning" />
        <span className="text-sm font-medium" style={{ color: "hsl(38 92% 40%)" }}>Pending Approval</span>
      </div>

      <button
        onClick={() => onNavigate("home")}
        className="w-full py-3.5 bg-primary text-primary-foreground font-semibold rounded-xl active:scale-[0.98] transition-transform text-sm shadow-md shadow-primary/20"
      >
        Back to Home
      </button>
    </div>
  );
};

export default BookingSummaryScreen;
