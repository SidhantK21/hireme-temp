import type { CSSProperties } from "react";

type SpinnerProps = {
  color: string;
  size?: number;
};

const bars = Array.from({ length: 12 }, (_, i) => i);

export function Spinner({ color, size = 20 }: SpinnerProps) {
  return (
    <div
      className="h-(--spinner-size,20px) w-(--spinner-size,20px)"
      style={
        {
          "--spinner-size": `${size}px`,
          "--spinner-color": color,
        } as CSSProperties
      }
    >
      <div
        className="relative left-1/2 top-1/2 h-(--spinner-size,20px) w-(--spinner-size,20px)"
      >
        {bars.map((i) => {
          const angle = i === 0 ? 0.0001 : i * 30;
          const delay = -1.2 + i * 0.1;

          return (
            <div
              key={`spinner-bar-${i}`}
              className="absolute left-[-10%] top-[-3.9%] h-[8%] w-[24%] rounded-[6px] bg-(--spinner-color) animate-[spinner-fade_1.2s_linear_infinite]"
              style={{
                animationDelay: `${delay}s`,
                transform: `rotate(${angle}deg) translate(146%)`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}