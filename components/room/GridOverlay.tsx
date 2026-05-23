"use client";
import { useState } from "react";
import Tile from "./Tile";
import Furniture from "../furniture/Furniture";

const GRID_SIZE = 6;

const TILE_WIDTH = 64;
const TILE_HEIGHT = 24;

export default function GridOverlay() {
    const tiles = [];
    const [hoveredTile, setHoveredTile] = useState<string | null>(null);

    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            const tileId = `${row}-${col}`;
            const x = (col - row) * (TILE_WIDTH / 2);
            const y = (col + row) * (TILE_HEIGHT / 2);

            tiles.push(
                <Tile 
                    key={tileId}
                    id={tileId}
                    x={x}
                    y={y}
                    hovered={hoveredTile == tileId}
                    onHover={() => setHoveredTile(tileId)}
                    onLeave={() => setHoveredTile(null)}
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
                    -translate-x-1/2
                    -translate-y-1/2
                    scale-78
                    md:scale-100
                "
                style={{
                    width: `${GRID_SIZE * TILE_WIDTH}px`,
                    height: `${GRID_SIZE * TILE_HEIGHT}px`,
                }}
            >
                <div
                    style={{
                        transform: `translateX(${((GRID_SIZE * TILE_WIDTH) / 2) - 30}px)`
                    }}
                >
                    {tiles}

                    <Furniture 
                        gridX={2}
                        gridY={2}
                    />
                </div>
            </div>
        </div>
    );
}