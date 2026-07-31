import Hero from "@/components/sections/Hero";
import CourtBuilder from "@/components/sections/CourtBuilder";
import ClubStats from "@/components/sections/ClubStats";
import Booking from "@/components/sections/Booking";
import Academy from "@/components/sections/Academy";
import Tournaments from "@/components/sections/Tournaments";
import Community from "@/components/sections/Community";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="w-full bg-void">
      <Hero />
      <CourtBuilder />
      <ClubStats />
      <Booking />
      <Academy />
      <Tournaments />
      <Community />
      <Footer />
    </main>
  );
}
