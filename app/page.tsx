"use client";
import Room from "@/components/room/Room";
import AppBar from "@/components/appbar/AppBar";
import BottomNavBar from "@/components/navbar/BottomNavbar";
import { useState, useEffect } from "react";
import { Furniture } from "@/types/furniture";

export default function Home() {
  const [furnitureData, setFurnitureData] = useState<Furniture[] | null>(null);

  useEffect(() => {
      fetch("/data/furniture.json")
          .then((res) => res.json())
          .then((data) => {
              setFurnitureData(data);
          });
  }, []);

  return (
  <>
    <AppBar/>

    <main className="
      flex-1
      md:pb-30

      flex
      justify-center
      items-center
      overflow-hidden
      bg-[#1b1a1a]
    ">
      <Room/>
    </main>

    <BottomNavBar
      furnitures={furnitureData ?? []}
    />
  </>
  );
}
