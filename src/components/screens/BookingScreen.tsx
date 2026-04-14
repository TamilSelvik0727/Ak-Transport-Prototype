import { useState } from "react";
import { Calculator, Send } from "lucide-react";
import type { BookingData } from "../AppShell";

interface Props {
  onSubmit: (booking: BookingData) => void;
}

const serviceTypes = ["Logistics Transport", "Home Shifting", "Pet Transport", "Fruits & Vegetables", "Fish Transport", "General Cargo"];

const BookingScreen = ({ onSubmit }: Props) => {
  const [form, setForm] = useState({
    serviceType: serviceTypes[0],
    pickupLocation: "",
    dropLocation: "",
    weight: "",
    loadType: "Full",
    pickupDate: "",
    deliveryDeadline: "",
    urgency: "Normal",
    notes: "",
  });
  const [price, setPrice] = useState<number | null>(null);

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const calculatePrice = () => {
    const distance = Math.floor(Math.random() * 400) + 50;
    const ratePerKm = form.urgency === "Urgent" ? 18 : 12;
    const weightCharge = (parseFloat(form.weight) || 10) * 2.5;
    const loadMultiplier = form.loadType === "Full" ? 1.5 : 1;
    const estimated = Math.round(distance * ratePerKm * loadMultiplier + weightCharge);
    setPrice(estimated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!price) calculatePrice();
    onSubmit({ ...form, estimatedPrice: price || 2500 });
  };

  const inputClass = "w-full px-4 py-3 rounded-xl bg-muted border-0 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30";
  const labelClass = "text-xs font-medium text-muted-foreground mb-1.5 block";

  return (
    <div className="px-5 pt-10 pb-6">
      <h1 className="text-xl font-bold text-foreground mb-5">New Booking</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className={labelClass}>Service Type</label>
          <select value={form.serviceType} onChange={(e) => update("serviceType", e.target.value)} className={inputClass}>
            {serviceTypes.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Pickup Location</label>
            <input placeholder="City / Area" value={form.pickupLocation} onChange={(e) => update("pickupLocation", e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Drop Location</label>
            <input placeholder="City / Area" value={form.dropLocation} onChange={(e) => update("dropLocation", e.target.value)} className={inputClass} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Weight (KG)</label>
            <input type="number" placeholder="e.g. 500" value={form.weight} onChange={(e) => update("weight", e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Load Type</label>
            <div className="flex bg-muted rounded-xl p-1">
              {["Full", "Part"].map((t) => (
                <button key={t} type="button" onClick={() => update("loadType", t)}
                  className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${form.loadType === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}
                >{t}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass}>Pickup Date</label>
            <input type="date" value={form.pickupDate} onChange={(e) => update("pickupDate", e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Delivery Deadline</label>
            <input type="date" value={form.deliveryDeadline} onChange={(e) => update("deliveryDeadline", e.target.value)} className={inputClass} />
          </div>
        </div>

        <div>
          <label className={labelClass}>Urgency</label>
          <div className="flex bg-muted rounded-xl p-1">
            {["Normal", "Urgent"].map((u) => (
              <button key={u} type="button" onClick={() => update("urgency", u)}
                className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${form.urgency === u ? (u === "Urgent" ? "bg-destructive text-destructive-foreground shadow-sm" : "bg-card text-foreground shadow-sm") : "text-muted-foreground"}`}
              >{u}</button>
            ))}
          </div>
        </div>

        <div>
          <label className={labelClass}>Notes (optional)</label>
          <textarea placeholder="Special instructions..." value={form.notes} onChange={(e) => update("notes", e.target.value)} rows={2} className={inputClass + " resize-none"} />
        </div>

        {/* Price */}
        {price !== null && (
          <div className="bg-accent rounded-2xl p-4 text-center screen-fade-in">
            <p className="text-xs text-accent-foreground/70 mb-1">Estimated Price</p>
            <p className="text-3xl font-bold text-accent-foreground">₹{price.toLocaleString()}</p>
          </div>
        )}

        <div className="flex gap-3">
          <button type="button" onClick={calculatePrice} className="flex-1 py-3.5 bg-muted text-foreground font-semibold rounded-xl flex items-center justify-center gap-2 text-sm active:scale-[0.98] transition-transform">
            <Calculator size={16} /> Calculate
          </button>
          <button type="submit" className="flex-1 py-3.5 bg-primary text-primary-foreground font-semibold rounded-xl flex items-center justify-center gap-2 text-sm active:scale-[0.98] transition-transform shadow-md shadow-primary/20">
            <Send size={16} /> Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingScreen;
