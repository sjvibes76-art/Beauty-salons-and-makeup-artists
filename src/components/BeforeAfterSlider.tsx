import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface BeforeAfterSliderProps {
  title: string;
  beforeImage: string;
  afterImage: string;
  beforeFilterCss?: string;
}

export function BeforeAfterSlider({
  title,
  beforeImage,
  afterImage,
  beforeFilterCss = 'grayscale(40%) brightness(0.85)',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="space-y-2">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#F1E4D8] select-none border border-[#2B1B17]/10">
        {/* After Layer (Full Background) */}
        <SafeImage
          src={afterImage}
          alt={`${title} — After transformation`}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before Layer (Clipped from Left) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SafeImage
            src={beforeImage}
            alt={`${title} — Before transformation`}
            className="w-full h-full object-cover"
            style={{ filter: beforeFilterCss }}
          />
        </div>

        {/* Labels */}
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#2B1B17]/80 text-[#FBF4EE] text-[11px] font-medium pointer-events-none">
          Before
        </span>
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#C2185B]/90 text-white text-[11px] font-medium pointer-events-none">
          After
        </span>

        {/* Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-md pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FBF4EE] border border-[#2B1B17]/20 shadow-lg flex items-center justify-center text-[#2B1B17]">
            <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>

        {/* Accessible Range Overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after for ${title}`}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>
    </div>
  );
}
