type TileProps = {
  id: string;
  x: number;
  y: number;
  hovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
};

export default function Tile({
  x,
  y,
  hovered,
  onHover,
  onLeave,
  onClick
}: TileProps) {
  return (
    <svg
      className="absolute overflow-visible"
      style={{
        left: x,
        top: y,
      }}
      width="64"
      height="24"

      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onClick}
    >
      <polygon
        points="32,0 64,12 32,24 0,12"
        fill={hovered ? "rgba(255,255,255,0.25)" : "transparent"}
        stroke="red"
        strokeOpacity="0.9"
      />
    </svg>
  );
}