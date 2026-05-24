"use client";

import Image from "next/image";
import GridOverlay from "./GridOverlay";

export default function Room() {
    return (
        <div className="relative w-full flex justify-center items-center">
            {/* Room */}
            {/* <div className="relative md:w-125 md:h-125 w-110 h-110"> */}
            <div className="
                relative
                w-[90vw]
                max-w-125
                max-h-[70vh]
                aspect-square
            ">
                <Image
                    src="/assets/rooms/Cuarto_3.png"
                    alt="Room"
                    className="pixel-art object-contain"
                    priority
                    fill
                    sizes="(max-width: 500px) 100vw"
                />
                
                {/* Grid */}
                <GridOverlay/>

            </div>
        </div>
    );
}