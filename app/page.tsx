"use client";
import Room from "@/components/room/Room";
import AppBar from "@/components/appbar/AppBar";
import BottomNavBar from "@/components/navbar/BottomNavbar";
import { useState, useEffect } from "react";
import { Furniture } from "@/types/furniture";
import { Constants as C } from "@/utils/constants";
import Image from "next/image";

export default function Home() {
  const [furnitureData, setFurnitureData] = useState<Furniture[] | null>(null);
  const debug = true;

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

    <main 
      className={`
        flex-1

        flex
        flex-col
        ${debug ? "justify-between" : "justify-center"}
        items-center
        overflow-hidden

        mt-15
        mb-24
        md:mb-30
      `}
      style={{
        background: C.MAIN_BG,
      }}
    
    >
      <Room/>

      {debug && (      
        <div className="w-full h-auto flex flex-col items-center gap-3">
          <div className="w-full flex items-center justify-between px-2">

            <div className="flex items-center justify-center overflow-hidden w-fit">
              <button className="rounded-full h-10 w-10 overflow-hidden"
                style={{
                  background: C.BTN_CHECK
                }}
              >
                <Image 
                  alt="Icono"
                  src={"/assets/btnIcons/check.png"}
                  width={512}
                  height={512}
                  className="object-contain w-full h-full scale-150"
                />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 w-fit">

              <button className="rounded-full h-10 w-10 overflow-hidden"
                style={{
                  background: C.BTN_ROTATE
                }}
              >
                <Image 
                  alt="Icono"
                  src={"/assets/btnIcons/rotate.png"}
                  width={512}
                  height={512}
                  className="object-contain w-full h-full scale-70"
                />
              </button>

              <button className="rounded-full h-10 w-10 overflow-hidden"
                style={{
                  background: C.BTN_DELETE
                }}
              >
                <Image 
                  alt="Icono"
                  src={"/assets/btnIcons/delete.png"}
                  width={512}
                  height={512}
                  className="object-contain w-full h-full scale-70"
                />
              </button>

            </div>
          </div>

          <div
            className="h-60 w-full border rounded-tr-2xl rounded-tl-2xl relative px-2"
            style={{
              background: C.BG_PANEL_FURNITURE,
              borderColor: C.BORDER_PANEL_FURNITURE              
            }}
          >
            {/* Linea del panel */}
            <div className="absolute h-1.5 w-16 left-1/2 right-1/2 -translate-x-1/2 top-5 rounded-full border border-black/10"
              style={{
                background: C.PANEL_LINE,
              }}
            />

            {/* Botones */}
            <div className="w-full mt-10 h-fit flex items-center gap-2 overflow-auto justify-start px-2">
              {
                furnitureData 
                ? furnitureData[0].btns.map(
                  (btn, index) => (
                    <button className={`h-8 w-fit px-2 border rounded-md text-sm ${index != 0 ? "border-black/15" : ''}`}
                      style={{
                        color: index == 0 ? "white" : C.TEXT,
                        background: index == 0 ? C.PANEL_BTN_ACTIVE : C.PANEL_BTN_INACTIVE,
                      }}
                    >
                      {btn.label}
                    </button>
                  )
                )
                : <div></div>
              }

            </div>
            <div></div>
          </div>
        </div>
      )}

    </main>


    <BottomNavBar
      furnitures={furnitureData ?? []}
    />
  </>
  );
}
