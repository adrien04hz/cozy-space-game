type TileProps = {
    x: number;
    y: number;
};

export default function Tile({ x, y } : TileProps) {
    return (
        <div className="
            absolute 
            w-16 
            h-16 
            border 
            border-white/20
            hover:bg-white/10 
            transition"

            style={{
                left: x,
                top: y,
                transform: "rotate(45deg) scaleY(0.5)",
            }}
        />
    );
}