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
      height="24"
    >
      <polygon
        points="32,0 64,12 32,24 0,12"
        fill="transparent"
        stroke="red"
        strokeOpacity="0.9"
      />
    </svg>
  );
}