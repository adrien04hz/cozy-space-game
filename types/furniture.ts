export interface Furniture {
    id:   number;
    icon: string;
    offset: number;
    scale?: number;
    btns: Btn[];
}

export interface Btn {
    id:        string;
    label:     string;
    furniture: FurnitureItem[];
}

export interface FurnitureItem {

    src: string;

    width: number;
    height: number;

    offsetX?: number;
    offsetY?: number;
    offsetXFlipped?: number;

    placementType: "grid" | "free";

    freeOffsetY?: number;
}