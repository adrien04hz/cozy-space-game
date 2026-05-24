"use client";
import { Furniture } from "@/types/furniture";
import Image from "next/image";
import { Constants as C } from "@/utils/constants";

interface Props {
    furnitures: Furniture[];
}

export default function BottomNavBar ({furnitures} : Props) {

    return (
        <div 
            className={`
                fixed
                bottom-0
                left-0

                w-full
                h-24
                md:h-30

                min-h-20

                z-50

                flex
                items-center
                justify-center

                border
            `}

            style={{
                background: C.BG_NAV,
                borderColor: C.BORDER_NAV
            }}
        
        >
            {
                furnitures.map(
                    (furniture) => (
                        <div key={furniture.id} className="w-20 h-20 relative flex items-center justify-center">
                            {true && (<div className="absolute z-40 w-16 h-16 rounded-2xl shadow-black/25 shadow-md"
                                style={{
                                    background: `${C.BG_BTN_NAV}`,
                                    opacity: '0.7',
                                }}
                            />)}
                            <Image
                                key={furniture.id}
                                alt="Furniture Icon"
                                src={furniture.icon}
                                width={120}
                                height={120}
                                className="pixel-art object-contain z-50"
                                style={{
                                    transform: `
                                        translateY(-${furniture.offset}%)
                                        scale(${furniture.scale
                                            ? furniture.scale / 100
                                            : 1.1
                                        })
                                    `,
                                }}
                            />
                        </div>
                    )
                )
            }
        </div>
    );
}