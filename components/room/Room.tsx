"use client";

import Image from "next/image";
import GridOverlay from "./GridOverlay";

export default function Room() {
    return (
        <div className="relative w-full flex justify-center items-center">
            {/* Room */}
            <div className="relative md:w-125 md:h-125 w-110 h-110">
                <Image
                    src="/assets/rooms/Cuarto_8.png"
                    alt="Room"
                    width={300}
                    height={300}
                    className="w-full h-full pixel-art"
                    priority
                />
            </div>

            {/* Grid */}
            <GridOverlay/>
        </div>
    );
}