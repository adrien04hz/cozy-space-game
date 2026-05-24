import { Constants as C } from "@/utils/constants";

export default function AppBar() {
    return (
        <div 
            className="
                fixed
                top-0
                left-0
                border
                w-full
                h-20
                z-50
                
                rounded-bl-xl
                rounded-br-xl

                flex
                items-center
                justify-center
                text-2xl
                font-semibold
                shadow-black/5
                shadow-md
                "

            style={{
                background: C.APP_BAR_BG,
                borderColor: C.APP_BAR_BORDER,
                color: C.TEXT,
            }}
        
        
        >
            Cozy Space
        </div>
    );
}