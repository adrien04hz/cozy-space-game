import { Furniture } from "@/types/furniture";
import Image from "next/image";

interface Props {
    furnitures: Furniture[];
}

export default function BottomNavBar ({furnitures} : Props) {
    return (
        <div className="max-w-screen h-30 bg-amber-300 flex items-center justify-center overflow-hidden">
            {
                furnitures.map(
                    (furniture) => (
                        <div key={furniture.id} className="w-30 h-30 relative border flex items-center justify-center">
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
                                            : 1.4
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