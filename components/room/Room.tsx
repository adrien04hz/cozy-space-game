"use client";

import Image from "next/image";
import GridOverlay from "./GridOverlay";
import { useRef, useState, useEffect } from "react";
import { FurnitureItem } from "@/types/furniture";

export default function Room({
    placingFurniture,
    setPlacingFurniture,
    roomSrc,
} : {
    placingFurniture: FurnitureItem | null;
    setPlacingFurniture: (placing: FurnitureItem | null) => void;
    roomSrc: string;
}) {
    const roomRef = useRef<HTMLDivElement>(null);
    const [worldScale, setWorldScale] = useState(1);

    useEffect(() => {

        const updateScale = () => {

            if (!roomRef.current)
                return;

            const roomWidth =
                roomRef.current.offsetWidth;

            const floorWidth =
                roomWidth * 0.967;

            setWorldScale(
                floorWidth / 480
            );
        };

        updateScale();

        window.addEventListener(
            "resize",
            updateScale
        );

        return () => {
            window.removeEventListener(
                "resize",
                updateScale
            );
        };

    }, []);

    return (
        <div className="relative w-full flex justify-center items-center">
            {/* Room */}
            <div 
                ref={roomRef}
                className="
                    relative
                    w-[90vw]
                    max-w-125
                    max-h-[70vh]
                    aspect-square
                "
            >
                <Image
                    src={roomSrc}
                    alt="Room"
                    className="pixel-art object-contain"
                    priority
                    fill
                    sizes="(max-width: 500px) 100vw"
                />
                
                {/* Grid */}
                <GridOverlay
                    worldScale={worldScale}
                    placingFurniture={placingFurniture}
                    setPlacingFurniture={setPlacingFurniture}
                />

            </div>
        </div>
    );
}