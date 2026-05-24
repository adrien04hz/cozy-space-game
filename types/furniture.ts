export interface Furniture {
    id:   string;
    icon: string;
    offset: number;
    scale?: number;
    btns: Btn[];
}

export interface Btn {
    id:        string;
    label:     string;
    furniture: string[];
}
