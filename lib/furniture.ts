export function getFurnitureTiles(
    startX: number,
    startY: number,
    width: number,
    height: number
) {

    const tiles = [];

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {

            tiles.push({
                x: startX + x,
                y: startY + y,
            });

        }
    }

    return tiles;
}