"use client";

import Image from "next/image";
import { isoToScreen } from "@/lib/isometric";

type FurnitureProps = {
    gridX: number;
    gridY: number;
    preview?: boolean;
    isFlipped?: boolean;
    interactive?: boolean;
    onClick?: () => void;
    selected?: boolean;
    worldScale: number;
    src: string | null;
};

export default function Furniture({
    gridX,
    gridY,
    preview,
    isFlipped,
    interactive,
    onClick,
    selected,
    src
}: FurnitureProps) {

    const { screenX, screenY } = isoToScreen(gridX, gridY);
    const zIndex = gridX + gridY;

    return (
        <div
            className={`
                absolute
                z-10
                origin-bottom
                pointer-events-none
            `}

            style={{
                left: screenX,
                top: screenY,
                zIndex,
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
                    src={src ?? "/assets/furniture/Camas/Cama_1.png"}
                    alt="Bed"
                    width={200}
                    height={200}
                    className={`pixel-art ${preview ? 'opacity-50' : ''} ${selected ? "brightness-125" : ""}`}
                />

                {interactive && (<div
                    className="
                        absolute
                        bottom-6
                        left-1/2
                        -translate-x-1/2
                        w-8
                        h-5
                        pointer-events-auto
                        border
                        border-white
                        hover:cursor-pointer
                    "

                    onClick={onClick}
                />)}
            </div>
        </div>
    );
}