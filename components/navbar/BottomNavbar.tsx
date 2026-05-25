"use client";
import { Furniture } from "@/types/furniture";
import Image from "next/image";
import { Constants as C } from "@/utils/constants";
import { motion } from "framer-motion";

interface Props {
    furnitures: Furniture[];
    index: number;
    setId: (id: number) => void;
}

export default function BottomNavBar ({furnitures, index, setId} : Props) {

    return (
        <div 
            className={`
                fixed
                bottom-0
                left-0

                w-full
                h-18
                md:h-25

                min-h-18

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
                        <div key={furniture.id} 
                            className="w-15 md:w-20 md:h-20 h-15 relative flex items-center justify-center "
                            onClick={() => setId(furniture.id)}
                        >
                            { index == furniture.id && (
                                <motion.div
                                    layoutId="navbar-highlight" 
                                    className="
                                        absolute
                                        z-40
                                        
                                        w-12
                                        h-12
                                        
                                        md:h-16
                                        md:w-16
                                        
                                        rounded-xl
                                        shadow-black/25 shadow-md"
                                    style={{
                                        background: `${C.BG_BTN_NAV}`,
                                        opacity: '0.7',
                                    }}

                                    transition={{
                                        type: "spring",
                                        stiffness: 400,
                                        damping: 30,
                                    }}
                                />
                            )}
                            <Image
                                key={furniture.id}
                                alt="Furniture Icon"
                                src={furniture.icon}
                                width={120}
                                height={120}
                                className="pixel-art object-contain z-50 pointer-events-none"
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