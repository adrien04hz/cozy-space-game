export interface Furniture {
    icon: string;
    btns: Btn[];
}

export interface Btn {
    id:        string;
    label:     string;
    furniture: string[];
}