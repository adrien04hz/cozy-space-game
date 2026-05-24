import { Constants as C } from "@/utils/constants";

export function BtnPanel ({
    active,
    label,
    setFurniture,
    index
}:{
    active: boolean,
    label: string,
    setFurniture: (id: number) => void,
    index: number,
}) {
    return (
        <button 
            className={`h-8 w-fit px-2 border rounded-md text-sm ${!active ? "border-black/15" : ''}`}

            style={{
                color: active ? "white" : C.TEXT,
                background: active ? C.PANEL_BTN_ACTIVE : C.PANEL_BTN_INACTIVE,
            }}

            onClick={ () => setFurniture(index)}
        >
            {label}
        </button>
    );
}