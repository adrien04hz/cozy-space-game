"use client";

import Image from "next/image";
import GridOverlay from "./GridOverlay";

export default function Room() {
    return (
        <div className="relative w-full flex justify-center items-center">
            {/* Room */}
            <div className="relative">
                <Image
                    src="/assets/rooms/Cuarto_8.png"
                    alt="Room"
                    width={300}
                    height={300}
                    className="w-75 md:w-125 h-auto pixel-art"
                    priority
                />
            </div>

            {/* Grid */}
            <GridOverlay/>
        </div>
    );
}