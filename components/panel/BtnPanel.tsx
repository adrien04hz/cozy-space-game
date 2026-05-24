import { Constants as C } from "@/utils/constants";

export function BtnPanel ({
    active,
    label
}:{
    active: boolean,
    label: string,
}) {
    return (
        <button 
            className={`h-8 w-fit px-2 border rounded-md text-sm ${!active ? "border-black/15" : ''}`}

            style={{
            color: active ? "white" : C.TEXT,
            background: active ? C.PANEL_BTN_ACTIVE : C.PANEL_BTN_INACTIVE,
            }}
        >
            {label}
        </button>
    );
}