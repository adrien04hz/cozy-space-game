"use client";

import Image from "next/image";
import { isoToScreen } from "@/lib/isometric";

type FurnitureProps = {
    gridX: number;
    gridY: number;
    preview?: boolean;
};

const TILE_WIDTH = 64;
const TILE_HEIGHT = 24;

export default function Furniture({
    gridX,
    gridY,
    preview
}: FurnitureProps) {

    const { screenX, screenY } = isoToScreen(gridX, gridY);

    return (
        <div
            className="
                absolute
                z-10
                scale-75
                md:scale-100
                origin-bottom
                pointer-events-none
            "

            style={{
                left: screenX,
                top: screenY,
            }}
        >
            <div
                className="
                    translate-x-[-38%]
                    translate-y-[-115%]
                    md:translate-x-[-26.5%]
                    md:translate-y-[-82%]
                "
            >
                <Image
                    src="/assets/furniture/Camas/Cama_1.png"
                    alt="Bed"
                    width={200}
                    height={200}
                    className={`pixel-art ${preview ? 'opacity-50' : ''}`}
                />
            </div>
        </div>
    );
}