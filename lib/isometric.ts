export const TILE_WIDTH = 64;
export const TILE_HEIGHT = 24;

export function isoToScreen(x: number, y: number, worldScale: number) {
    return {
        screenX:
            ((x - y) * (TILE_WIDTH / 2)) * worldScale,

        screenY:
            (x + y) * (TILE_HEIGHT / 2 ) * worldScale,
    };
}