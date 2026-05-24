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
    flex
    justify-center
    items-center
    bg-[#1b1a1a]
    overflow-hidden
    ">
      <Room/>
    </main>

    <BottomNavBar
      furnitures={furnitureData ?? []}
    />
  </>
  );
}
