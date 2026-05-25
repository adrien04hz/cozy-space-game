"use client";
import { useEffect, useState } from "react";
import Tile from "./Tile";
import Furniture from "../furniture/Furniture";
import { isoToScreen, screenToIso } from "@/lib/isometric";
import { getFurnitureTiles } from "@/lib/furniture";
import Image from "next/image";
import { Constants as C } from "@/utils/constants";
import { FurnitureItem } from "@/types/furniture";
import { motion } from "framer-motion";

const GRID_SIZE = 6;

const TILE_WIDTH = 64;
const TILE_HEIGHT = 24;

export default function GridOverlay({
    worldScale,
    placingFurniture,
    setPlacingFurniture,
} : {
    worldScale: number,
    placingFurniture: FurnitureItem | null;
    setPlacingFurniture: (placing : FurnitureItem | null) => void
}) {
    const tiles = [];
    const [hoveredTile, setHoveredTile] = useState<string | null>(null);
    const hoveredCoords = hoveredTile ? hoveredTile.split("-").map(Number) : null;
    const [isFlipped, setIsFlipped] = useState(false);
    const [selectedFurnitureId, setSelectedFurnitureId] = useState<string | null>(null);

    const [editingFurnitureId, setEditingFurnitureId] = useState<string | null>(null);

    const furnitureWidth =
        !isFlipped
            ? placingFurniture?.width
            : placingFurniture?.height

    const furnitureHeight =
        !isFlipped
            ? placingFurniture?.height
            : placingFurniture?.width

    const footprintTiles = hoveredCoords && placingFurniture && placingFurniture.placementType === "grid"
        ? getFurnitureTiles(hoveredCoords[1], hoveredCoords[0], furnitureWidth ?? 1, furnitureHeight ?? 1)
        : [];

    const [placedFurniture, setPlacedFurniture] = useState<{
        x: number;
        y: number;
        id: string;
        isFlipped: boolean;
        width: number;
        height: number;
        src: string;
        offsetX?: number;
        offsetY?: number;
        offsetXFlipped?: number;
        placementType: "grid" | "free";

        freeX?: number;
        freeY?: number;

        freeOffsetY?: number;
    }[]>([]);

    const isTileOccupied = (
        x: number,
        y: number
    ) => {
        return placedFurniture.some(
            (furniture) => {
                if (
                    furniture.id ===
                    editingFurnitureId
                )
                    return false;

                const tiles =
                    getFurnitureTiles(
                        furniture.x,
                        furniture.y,
                        furniture.width,
                        furniture.height
                    );

                return tiles.some(
                    (tile) =>
                        tile.x === x &&
                        tile.y === y
                );

            }
        );
    };

    const isPlacementValid =
        placingFurniture?.placementType === "free" ? true :
        footprintTiles.every((tile) => {
            const insideGrid =
                tile.x >= 0 &&
                tile.y >= 0 &&
                tile.x < GRID_SIZE &&
                tile.y < GRID_SIZE;

            if (!insideGrid)
                return false;

            return !isTileOccupied(
                tile.x,
                tile.y
            );
        });

    const confirmPlacement = () => {

        if (!placingFurniture)
            return;

        if (!hoveredCoords)
            return;

        if (!isPlacementValid)
            return;

        setPlacedFurniture((prev) => {

            const filtered =
                prev.filter(
                    (furniture) =>
                        furniture.id !==
                        editingFurnitureId
                );

            return [
                ...filtered,
                {
                    x: hoveredCoords[1],
                    y: hoveredCoords[0],

                    id:
                        editingFurnitureId ??
                        Math.random().toString(),

                    isFlipped,

                    width:
                        placingFurniture.width,

                    height:
                        placingFurniture.height,

                    src:
                        placingFurniture.src,

                    offsetX:
                        placingFurniture.offsetX,

                    offsetY:
                        placingFurniture.offsetY,

                    offsetXFlipped:
                        placingFurniture.offsetXFlipped,
                    
                    placementType:
                        placingFurniture.placementType,

                    freeX:
                        hoveredCoords[1],

                    freeY:
                        hoveredCoords[0],

                    freeOffsetY: placingFurniture.freeOffsetY,
                },
            ];

        });

        setPlacingFurniture(null);
        setEditingFurnitureId(null);

    };
    

    const handlePointerMove = (
        e: React.PointerEvent<HTMLDivElement>
    ) => {

        const rect =
            e.currentTarget.getBoundingClientRect();

        const localX =
            (e.clientX - rect.left) / worldScale;

        const localY =
            (e.clientY - rect.top) / worldScale;

        const { x, y } =
            screenToIso(
                localX -
                ((GRID_SIZE * TILE_WIDTH) / 2) + 30,

                localY
            );

            if (
                placingFurniture?.placementType
                === "free"
            ) {

                setHoveredTile(
                    `${y}-${x}`
                );

                return;
            }

        if (
            x >= 0 &&
            y >= 0 &&
            x < GRID_SIZE &&
            y < GRID_SIZE
        ) {

            setHoveredTile(`${y}-${x}`);

        }

    }; 

    useEffect(() => {

        if (
            placingFurniture &&
            !editingFurnitureId
        ) {

            setHoveredTile(null);

            setIsFlipped(false);

        }

    }, [placingFurniture]);

    useEffect(() => {

        const handleKeyDown = (
            e: KeyboardEvent
        ) => {

            if (e.key.toLowerCase() === "r") {

                setIsFlipped((prev) =>
                    !prev ? true : false
                );

            }

        };

        window.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {
            window.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };

    }, []);

    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            const tileId = `${row}-${col}`;
            const { screenX, screenY } = isoToScreen(col, row);

            tiles.push(
                <Tile 
                    key={tileId}
                    id={tileId}
                    x={screenX}
                    y={screenY}
                    hovered={hoveredTile == tileId}

                    previewed={
                        footprintTiles.some(
                            (tile) =>
                                tile.x === col &&
                                tile.y === row
                        )
                    }

                    invalid={!isPlacementValid}
                />
            );
        }
    }

    return (
        <div
            className="
                absolute
                inset-0
            "
        >
            <div 
                className="
                    absolute
                    left-[49.8%]
                    top-[81%]
                "
                style={{
                    width: `${GRID_SIZE * TILE_WIDTH}px`,
                    height: `${GRID_SIZE * TILE_HEIGHT}px`,
                    transform: `
                        translate(-50%, -50%)
                        scale(${worldScale})
                        rotate(-0.2deg)
                    `,
                }}
            >
                <div
                    style={{
                        transform: `translateX(${((GRID_SIZE * TILE_WIDTH) / 2) - 30}px)`
                    }}
                    onPointerMove={handlePointerMove}
                >

                    {
                        placingFurniture && placingFurniture.placementType === "grid" && (
                            <motion.div
                                initial={{
                                    opacity: 0
                                }}

                                animate={{
                                    opacity: 1
                                }}

                                exit={{
                                    opacity: 0
                                }}

                                transition={{
                                    duration: 0.2
                                }}
                            >
                                {tiles}
                            </motion.div>
                        )
                    }

                    {
                        hoveredCoords && 
                        placingFurniture && (
                            
                            <>
                            <Furniture
                                src={placingFurniture?.src}
                                gridX={hoveredCoords[1]}
                                gridY={hoveredCoords[0]}
                                preview
                                isFlipped={isFlipped}
                                worldScale={worldScale}
                                offsetX={placingFurniture.offsetX}
                                offsetY={placingFurniture.offsetY}
                                offsetXFlipped={placingFurniture.offsetXFlipped}
                                freeOffsetY={placingFurniture.freeOffsetY}
                            />


                            <div
                                className="
                                    absolute
                                    z-999

                                    flex
                                    flex-col
                                    gap-2
                                "
                                style={{
                                    left:
                                        isoToScreen(
                                            hoveredCoords[1],
                                            hoveredCoords[0]
                                        ).screenX + 120,

                                    top:
                                        isoToScreen(
                                            hoveredCoords[1],
                                            hoveredCoords[0]
                                        ).screenY - 100,
                                }}
                            >

                                {/* Confirm */}
                                <button className="rounded-full h-10 w-10 overflow-hidden"
                                    style={{
                                        background: C.BTN_CHECK
                                    }}

                                    onClick={confirmPlacement}
                                >
                                    <Image 
                                    alt="Icono"
                                    src={"/assets/btnIcons/check.png"}
                                    width={512}
                                    height={512}
                                    className="object-contain w-full h-full scale-150"
                                    />
                                </button>

                                {/* Rotate */}
                                <button className="rounded-full h-10 w-10 overflow-hidden"
                                    style={{
                                        background: C.BTN_ROTATE
                                    }}

                                    onClick={() =>
                                        setIsFlipped((prev) => !prev)
                                    }
                                >
                                    <Image 
                                    alt="Icono"
                                    src={"/assets/btnIcons/rotate.png"}
                                    width={512}
                                    height={512}
                                    className="object-contain w-full h-full scale-70"
                                    />
                                </button>

                                {/* Remove */}
                                <button className="rounded-full h-10 w-10 overflow-hidden"
                                    style={{
                                        background: C.BTN_DELETE
                                    }}

                                    onClick={() => {

                                        setPlacedFurniture((prev) =>
                                            prev.filter(
                                                (furniture) =>
                                                    furniture.id !==
                                                    editingFurnitureId
                                            )
                                        );

                                        setPlacingFurniture(null);
                                        setEditingFurnitureId(null);
                                        setSelectedFurnitureId(null);

                                    }}
                                >
                                    <Image 
                                    alt="Icono"
                                    src={"/assets/btnIcons/delete.png"}
                                    width={512}
                                    height={512}
                                    className="object-contain w-full h-full scale-70"
                                    />
                                </button>

                            </div>
                            </>
                        )
                    }


                    {
                        placedFurniture.map((furniture) => {
                            if (furniture.id === editingFurnitureId) return null;
                            return (
                            <Furniture
                                src={furniture.src}
                                freeOffsetY={furniture.freeOffsetY}
                                key={furniture.id}
                                gridX={furniture.x}
                                gridY={furniture.y}
                                isFlipped={furniture.isFlipped}
                                worldScale={worldScale}
                                interactive
                                offsetX={furniture.offsetX}
                                offsetY={furniture.offsetY}
                                offsetXFlipped={furniture.offsetXFlipped}

                                onClick={() => {

                                    setSelectedFurnitureId(
                                        furniture.id
                                    );

                                    setHoveredTile(
                                        `${furniture.y}-${furniture.x}`
                                    );

                                    setPlacingFurniture({
                                        src: furniture.src,

                                        width: furniture.width,
                                        height: furniture.height,

                                        offsetX: furniture.offsetX,
                                        offsetY: furniture.offsetY,

                                        offsetXFlipped:
                                            furniture.offsetXFlipped,

                                        placementType: furniture.placementType
                                    });

                                    setIsFlipped(
                                        furniture.isFlipped
                                    );

                                    setEditingFurnitureId(
                                        furniture.id
                                    );

                                }}

                                selected={
                                    selectedFurnitureId === furniture.id
                                }
                            /> );
                        })
                    }
                </div>
            </div>
        </div>
    );
}