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