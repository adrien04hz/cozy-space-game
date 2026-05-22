"use client";

import Image from "next/image";
import GridOverlay from "./GridOverlay";

export default function Room() {
    return (
        <div className="relative w-full flex justify-center items-center">
            {/* Room */}
            <div className="relative w-125 h-125">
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