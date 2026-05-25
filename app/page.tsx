"use client";
import Room from "@/components/room/Room";
import AppBar from "@/components/appbar/AppBar";
import BottomNavBar from "@/components/navbar/BottomNavbar";
import { useState, useEffect } from "react";
import { Furniture, FurnitureItem } from "@/types/furniture";
import { Constants as C } from "@/utils/constants";
import Image from "next/image";
import { BtnPanel } from "@/components/panel/BtnPanel";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Room {
  id: number;
  name: string;
  src: string;
}

export default function Home() {
  const [furnitureData, setFurnitureData] = useState<Furniture[] | null>(null);
  const [rooms, setRooms] = useState<Room[] | null>(null);
  const debug = true;

  const [selectedId, setSelectedId] = useState<number>(1);
  const [selectedFurnitureId, setSelectedFurnitureId] = useState<number>(0);

  const [placingFurniture, setPlacingFurniture] = useState<FurnitureItem | null>(null);

  const [selectedRoom, setSelectedRoom] = useState(0);

  const selectId = (id:number) => {
    setSelectedId(id);
    setSelectedFurnitureId(0);
  }


  useEffect(() => {
      fetch("/data/furniture.json")
          .then((res) => res.json())
          .then((data) => {
              setFurnitureData(data);
          });

      fetch("/data/rooms.json")
          .then((res) => res.json())
          .then((data) => {
              setRooms(data);
          });
  }, []);

  return (
  <>

    <div
        className="
            absolute
            top-17

            w-full
            h-12

            z-9999

            flex
            justify-between
            items-center

            px-4
        "
    >

        {/* Left */}
        <button
            className="
                w-8
                h-8

                rounded-full

                flex
                items-center
                justify-center

                backdrop-blur-md
            "

            style={{
                background: C.PANEL_BTN_INACTIVE
            }}

            onClick={() =>
                setSelectedRoom((prev) =>

                    prev <= 0
                        ? rooms!.length - 1
                        : prev - 1
                )
            }
        >
            <ChevronLeft size={20}/>
        </button>


        {/* Right */}
        <button
            className="
                w-8
                h-8

                rounded-full

                flex
                items-center
                justify-center

                backdrop-blur-md
            "

            style={{
                background: C.PANEL_BTN_INACTIVE
            }}

            onClick={() =>
                setSelectedRoom((prev) =>

                    prev >= rooms!.length - 1
                        ? 0
                        : prev + 1
                )
            }
        >
            <ChevronRight size={20}/>
        </button>

    </div>
    <AppBar/>

    <main 
      className={`
        flex-1

        flex
        flex-col
        ${debug ? "justify-between" : "justify-center"}
        items-center
        overflow-hidden

        mt-15
        mb-18
        md:mb-30
      `}
      style={{
        background: C.MAIN_BG,
      }}
    
    >
      <Room
        placingFurniture={placingFurniture}
        setPlacingFurniture={setPlacingFurniture}
        roomSrc={rooms ? rooms[selectedRoom].src : "/assets/rooms/Cuarto_3.png"}
      />

      {debug && (      
        <div className="w-full h-auto flex flex-col items-center gap-3">
          {/* Panel */}
          <div
            className="h-70 w-full border rounded-tr-2xl rounded-tl-2xl relative px-2 flex flex-col items-center gap-5"
            style={{
              background: C.BG_PANEL_FURNITURE,
              borderColor: C.BORDER_PANEL_FURNITURE              
            }}
          >

            {/* Botones */}
            <div className="w-full mt-6 h-fit flex items-center gap-2 overflow-auto justify-start px-2">
              {
                furnitureData 
                ? furnitureData[selectedId - 1].btns.map(
                  (btn, index) => (
                    <BtnPanel 
                      key={index} 
                      active={selectedFurnitureId == index}
                      label={btn.label}
                      index={index}
                      setFurniture={setSelectedFurnitureId}
                    />
                  )
                )
                : <div key={1}></div>
              }

            </div>

            {/* Furniture */}
            <div className="w-full h-48 grid grid-cols-4 md:grid-cols-13 overflow-auto gap-3 justify-items-center">
              {
                furnitureData
                ? furnitureData[selectedId - 1].btns[selectedFurnitureId].furniture.map(
                  (furniture, index) => (
                    <div key={index} className="h-18 w-18 border rounded-lg"
                      style={{
                        background: C.BG_FURNITURE_SQUARE,
                        borderColor: C.BORDER_FURNITURE_SQUARE
                      }}

                      onClick={
                        () => {
                          setPlacingFurniture(
                            furniture
                          );
                        }
                      }
                    >
                      <Image 
                        key={index}
                        alt="Furniture"
                        src={furniture}
                        width={120}
                        height={120}
                        className="w-full h-full object-contain pixel-art -translate-y-2"
                      />
                    </div>
                  )
                )
                : <div key={1}></div>
              }
            </div>
          </div>
        </div>
      )}

    </main>


    <BottomNavBar
      furnitures={furnitureData ?? []}
      index={selectedId}
      setId={selectId}
    />
  </>
  );
}
