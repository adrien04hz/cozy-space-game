type TileProps = {
  id: string;
  x: number;
  y: number;
  hovered: boolean;
  previewed?: boolean;
  invalid?: boolean;
};

export default function Tile({
  x,
  y,
  hovered,
  previewed,
  invalid
}: TileProps) {
  return (
    <svg
      className="absolute overflow-visible"
      style={{
        left: x,
        top: y,

        touchAction: "none"
      }}
      width="64"
      height="24"
    >
      <polygon
        points="32,0 64,12 32,24 0,12"
        fill={
            previewed
                ? invalid
                    ? "rgba(255,90,90,0.28)"
                    : "rgba(80,255,140,0.28)"
                : hovered
                    ? "rgba(255,255,255,0.10)"
                    : "transparent"
        }
        stroke="rgba(255,255,255,0.18)"
        strokeOpacity="0.9"
      />
    </svg>
  );
}