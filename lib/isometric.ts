export const TILE_WIDTH = 64;
export const TILE_HEIGHT = 24;

export const GRID_OFFSET_X = 0;
export const GRID_OFFSET_Y = 0;

export function isoToScreen(x: number, y: number, scale: number = 1) {
    return {
        screenX:
            ((x - y) * (TILE_WIDTH / 2)) * scale + GRID_OFFSET_X,

        screenY:
            ((x + y) * (TILE_HEIGHT / 2)) * scale + GRID_OFFSET_Y,
    };
}