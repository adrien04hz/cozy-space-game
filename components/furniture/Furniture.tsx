"use client";

import Image from "next/image";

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

    const screenX = (gridX - gridY) * (TILE_WIDTH / 2);
    const screenY = (gridX + gridY) * (TILE_HEIGHT / 2);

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
                    translateX(160px)
                    translateY(0px)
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