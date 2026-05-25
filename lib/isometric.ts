export const TILE_WIDTH = 64;
export const TILE_HEIGHT = 24;

export function isoToScreen(x: number, y: number) {
    return {
        screenX:
            ((x - y) * (TILE_WIDTH / 2)),

        screenY:
            (x + y) * (TILE_HEIGHT / 2 ),
    };
}

export function screenToIso(
    screenX: number,
    screenY: number
) {

    const x =
        (screenX / (TILE_WIDTH / 2) +
        screenY / (TILE_HEIGHT / 2)) / 2;

    const y =
        (screenY / (TILE_HEIGHT / 2) -
        screenX / (TILE_WIDTH / 2)) / 2;

    return {
        x: Math.floor(x),
        y: Math.floor(y),
    };
}