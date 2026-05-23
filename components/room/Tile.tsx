type TileProps = {
  id: string;
  x: number;
  y: number;
  hovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
  previewed?: boolean;
  invalid?: boolean;
};

export default function Tile({
  x,
  y,
  hovered,
  onHover,
  onLeave,
  onClick,
  previewed,
  invalid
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
        fill={
            previewed
                ? invalid
                    ? "rgba(255,0,0,0.35)"
                    : "rgba(0,255,100,0.35)"
                : hovered
                    ? "rgba(255,255,255,0.2)"
                    : "transparent"
        }
        stroke="red"
        strokeOpacity="0.9"
      />
    </svg>
  );
}