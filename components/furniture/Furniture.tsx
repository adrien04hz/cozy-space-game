"use client";

import Image from "next/image";
import { isoToScreen } from "@/lib/isometric";

type FurnitureProps = {
    gridX: number;
    gridY: number;
};

const TILE_WIDTH = 64;
const TILE_HEIGHT = 24;

export default function Furniture({
    gridX,
    gridY,
}: FurnitureProps) {

    const { screenX, screenY } = isoToScreen(gridX, gridY);

    return (
        <div
            className="
                absolute
                z-10
            "

            style={{
                left: screenX,
                top: screenY,
                transform: `
                    translateX(-10%)
                    translateY(-75%)
                `,
            }}
        >
            <Image
                src="/assets/furniture/Camas/Cama_1.png"
                alt="Bed"
                width={120}
                height={120}
                className="pixel-art"
            />
        </div>
    );
}