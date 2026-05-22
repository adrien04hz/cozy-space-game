type TileProps = {
  x: number;
  y: number;
};

export default function Tile({ x, y }: TileProps) {
  return (
    <svg
      className="absolute overflow-visible"
      style={{
        left: x,
        top: y,
      }}
      width="64"
      height="32"
    >
      <polygon
        points="32,0 64,16 32,32 0,16"
        fill="transparent"
        stroke="white"
        strokeOpacity="0.3"
      />
    </svg>
  );
}