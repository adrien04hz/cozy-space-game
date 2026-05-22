import Tile from "./Tile";

const GRID_SIZE = 6;

const TILE_WIDTH = 64;
const TILE_HEIGHT = 24;

export default function GridOverlay() {
    const tiles = [];

    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            const x = (col - row) * (TILE_WIDTH / 2);
            const y = (col + row) * (TILE_HEIGHT / 2);

            tiles.push(
                <Tile 
                    key={`${row}-${col}`}
                    x={x}
                    y={y}
                />
            );
        }
    }
    return (
        <div
            className="
                absolute
                left-[48.5%]
                top-[67%]
                -translate-x-1/2
                -translate-y-1/2
                
            "
        >
            {tiles}
        </div>
    );
}