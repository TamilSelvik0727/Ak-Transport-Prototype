import { Bell, Truck, CheckCircle2, XCircle, Clock } from "lucide-react";

interface Notification {
  id: number;
  text: string;
  time: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  { id: 100, text: "Your booking #1023 has been delivered successfully!", time: "2h ago", read: true },
  { id: 101, text: "Booking #1022 is now In Transit", time: "5h ago", read: true },
  { id: 102, text: "Booking #1021 has been approved", time: "1 day ago", read: true },
  { id: 103, text: "Booking #1020 was rejected — please update details", time: "2 days ago", read: true },
];

const getIcon = (text: string) => {
  if (text.includes("delivered")) return <CheckCircle2 size={18} className="text-success" />;
  if (text.includes("Transit")) return <Truck size={18} className="text-info" />;
  if (text.includes("approved")) return <CheckCircle2 size={18} className="text-primary" />;
  if (text.includes("rejected")) return <XCircle size={18} className="text-destructive" />;
  return <Bell size={18} className="text-primary" />;
};

const NotificationsScreen = ({ notifications }: { notifications: Notification[] }) => {
  const all = [...notifications, ...mockNotifications];

  return (
    <div className="px-5 pt-10 pb-6">
      <h1 className="text-xl font-bold text-foreground mb-5">Notifications</h1>
      <div className="flex flex-col gap-2">
        {all.map((n) => (
          <div
            key={n.id}
            className={`flex items-start gap-3 p-4 rounded-2xl border transition-all ${
              n.read ? "bg-card border-border" : "bg-accent border-primary/20"
            }`}
          >
            <div className="mt-0.5 shrink-0">{getIcon(n.text)}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground leading-snug">{n.text}</p>
              <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
            </div>
            {!n.read && <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsScreen;
