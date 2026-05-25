"use client";
import Room from "@/components/room/Room";
import AppBar from "@/components/appbar/AppBar";
import BottomNavBar from "@/components/navbar/BottomNavbar";
import { useState, useEffect } from "react";
import { Furniture } from "@/types/furniture";
import { Constants as C } from "@/utils/constants";
import Image from "next/image";
import { BtnPanel } from "@/components/panel/BtnPanel";

export default function Home() {
  const [furnitureData, setFurnitureData] = useState<Furniture[] | null>(null);
  const debug = true;

  const [selectedId, setSelectedId] = useState<number>(1);
  const [selectedFurnitureId, setSelectedFurnitureId] = useState<number>(0);

  const [placingFurniture, setPlacingFurniture] = useState<string | null>(null);

  const selectId = (id:number) => {
    setSelectedId(id);
    setSelectedFurnitureId(0);
  }

  const selectFurniture = (id:number) => {
    setSelectedFurnitureId(id);
  }

  const placingFurnitureSet = (placing : string | null) => {
    setPlacingFurniture(placing);
  }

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
        mb-18
        md:mb-30
      `}
      style={{
        background: C.MAIN_BG,
      }}
    
    >
      <Room
        placingFurniture={placingFurniture}
        setPlacingFurniture={placingFurnitureSet}
      />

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
          
          {/* Panel */}
          <div
            className="h-60 w-full border rounded-tr-2xl rounded-tl-2xl relative px-2 flex flex-col items-center gap-5"
            style={{
              background: C.BG_PANEL_FURNITURE,
              borderColor: C.BORDER_PANEL_FURNITURE              
            }}
          >

            {/* Botones */}
            <div className="w-full mt-5 h-fit flex items-center gap-2 overflow-auto justify-start px-2">
              {
                furnitureData 
                ? furnitureData[selectedId - 1].btns.map(
                  (btn, index) => (
                    <BtnPanel 
                      key={index} 
                      active={selectedFurnitureId == index}
                      label={btn.label}
                      index={index}
                      setFurniture={selectFurniture}
                    />
                  )
                )
                : <div key={1}></div>
              }

            </div>

            {/* Furniture */}
            <div className="w-full h-38 grid grid-cols-4 md:grid-cols-13 overflow-auto gap-3 justify-items-center">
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
