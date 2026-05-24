import Room from "@/components/room/Room";
import AppBar from "@/components/appbar/AppBar";
import BottomNavBar from "@/components/navbar/BottomNavbar";

export default function Home() {
  return (
  <>
    <AppBar/>

    <main className="
    flex-1
    flex
    justify-center
    items-center
    bg-[#1b1a1a]
    overflow-hidden
    ">
      <Room/>
    </main>

    <BottomNavBar/>
  </>
  );
}
