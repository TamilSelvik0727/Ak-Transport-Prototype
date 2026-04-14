import { useState } from "react";
import { Home, ClipboardList, Bell, User } from "lucide-react";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import BookingScreen from "./screens/BookingScreen";
import BookingSummaryScreen from "./screens/BookingSummaryScreen";
import NotificationsScreen from "./screens/NotificationsScreen";
import ProfileScreen from "./screens/ProfileScreen";

export type Screen = "login" | "home" | "booking" | "summary" | "notifications" | "profile";

export interface BookingData {
  serviceType: string;
  pickupLocation: string;
  dropLocation: string;
  weight: string;
  loadType: string;
  pickupDate: string;
  deliveryDeadline: string;
  urgency: string;
  notes: string;
  estimatedPrice: number;
}

const navItems = [
  { id: "home" as Screen, icon: Home, label: "Home" },
  { id: "booking" as Screen, icon: ClipboardList, label: "Bookings" },
  { id: "notifications" as Screen, icon: Bell, label: "Alerts" },
  { id: "profile" as Screen, icon: User, label: "Profile" },
];

const AppShell = () => {
  const [screen, setScreen] = useState<Screen>("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("Amit Kumar");
  const [userPhone, setUserPhone] = useState("9876543210");
  const [currentBooking, setCurrentBooking] = useState<BookingData | null>(null);
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Welcome to AK Transport Services!", time: "Just now", read: false },
  ]);

  const handleLogin = (name: string, phone: string) => {
    setUserName(name);
    setUserPhone(phone);
    setIsLoggedIn(true);
    setScreen("home");
  };

  const handleBookingSubmit = (booking: BookingData) => {
    setCurrentBooking(booking);
    setBookings((prev) => [booking, ...prev]);
    setNotifications((prev) => [
      { id: Date.now(), text: `Booking submitted: ${booking.serviceType}`, time: "Just now", read: false },
      ...prev,
    ]);
    setScreen("summary");
  };

  const navigate = (s: Screen) => setScreen(s);

  const renderScreen = () => {
    switch (screen) {
      case "login":
        return <LoginScreen onLogin={handleLogin} />;
      case "home":
        return <HomeScreen userName={userName} onNavigate={navigate} />;
      case "booking":
        return <BookingScreen onSubmit={handleBookingSubmit} />;
      case "summary":
        return <BookingSummaryScreen booking={currentBooking} onNavigate={navigate} />;
      case "notifications":
        return <NotificationsScreen notifications={notifications} />;
      case "profile":
        return <ProfileScreen userName={userName} userPhone={userPhone} bookings={bookings} />;
      default:
        return <HomeScreen userName={userName} onNavigate={navigate} />;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/50">
      <div className="relative w-full max-w-[400px] h-[100dvh] sm:h-[740px] bg-background sm:rounded-3xl sm:shadow-2xl overflow-hidden flex flex-col">
        {/* Screen content */}
        <div className="flex-1 overflow-y-auto">
          <div key={screen} className="screen-slide-in">
            {renderScreen()}
          </div>
        </div>

        {/* Bottom Nav */}
        {isLoggedIn && screen !== "login" && (
          <nav className="flex items-center justify-around bg-card border-t border-border px-2 py-2 shrink-0">
            {navItems.map((item) => {
              const active = screen === item.id || (item.id === "booking" && screen === "summary");
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all ${
                    active
                      ? "text-primary bg-accent"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <item.icon size={20} strokeWidth={active ? 2.5 : 1.8} />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
};

export default AppShell;
