"use client";

import Image from "next/image";
import { isoToScreen } from "@/lib/isometric";

type FurnitureProps = {
    gridX: number;
    gridY: number;
    preview?: boolean;
    isFlipped?: boolean;
};

export default function Furniture({
    gridX,
    gridY,
    preview,
    isFlipped
}: FurnitureProps) {

    const { screenX, screenY } = isoToScreen(gridX, gridY);
    const zIndex = gridX + gridY;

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
                zIndex
            }}
        >
            <div
                className={`
                    ${isFlipped 
                        ? "translate-x-[-52%] md:translate-x-[-42.2%]"
                        : "translate-x-[-38%] md:translate-x-[-26.5%]"
                    }
                    
                    translate-y-[-115%]
                    md:translate-y-[-82%]
                `}

                style={{
                    transform: `
                        scaleX(${isFlipped ? -1 : 1})
                    `,
                }}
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