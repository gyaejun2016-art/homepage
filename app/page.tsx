import Hero from "@/components/Hero";
import PlayerStats from "@/components/PlayerStats";
import Inventory from "@/components/Inventory";
import DangerZone from "@/components/DangerZone";
import MessageBoard from "@/components/MessageBoard";
import PoopButton from "@/components/PoopButton";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <PlayerStats />
      <Inventory />
      <DangerZone />
      <MessageBoard />
      <PoopButton />
      <Footer />
    </main>
  );
}
