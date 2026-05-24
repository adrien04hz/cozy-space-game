"use client";
import { Furniture } from "@/types/furniture";
import Image from "next/image";
import { Constants as C } from "@/utils/constans";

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
                justify-between
            `}

            style={{
                background: C.BG_NAV,
            }}
        
        >
            {
                furnitures.map(
                    (furniture) => (
                        <div key={furniture.id} className="w-20 h-20 relative border flex items-center justify-center">
                            <Image
                                key={furniture.id}
                                alt="Furniture Icon"
                                src={furniture.icon}
                                width={120}
                                height={120}
                                className="pixel-art object-contain"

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