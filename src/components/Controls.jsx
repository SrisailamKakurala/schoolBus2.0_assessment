import { Play, Pause, RotateCcw, Gauge } from 'lucide-react';

/**
 * Modern floating controls for vehicle simulation
 */
export default function Controls({ 
  isPlaying, 
  onPlay, 
  onPause, 
  onReset, 
  speedMultiplier, 
  onSpeedChange, 
  disabled 
}) {
  return (
    <div className="absolute lg:bottom-6 md:bottom-4 bottom-2 left-1/2 transform -translate-x-1/2 z-[1000]">
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-4">
        <div className="flex items-center gap-4">
          {/* Main Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={isPlaying ? onPause : onPlay}
              disabled={disabled}
              className="w-12 h-12 rounded-full bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400 transition-all duration-200 flex items-center justify-center shadow-md hover:shadow-lg"
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
            </button>
            
            <button
              onClick={onReset}
              className="w-12 h-12 rounded-full bg-gray-600 text-white hover:bg-gray-700 transition-all duration-200 flex items-center justify-center shadow-md hover:shadow-lg"
            >
              <RotateCcw size={20} />
            </button>
          </div>

          {/* Speed Control */}
          <div className="flex items-center gap-3 px-4 py-2 bg-gray-50/80 rounded-xl">
            <Gauge size={18} className="text-gray-600" />
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0.5"
                max="5"
                step="0.5"
                value={speedMultiplier}
                onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
                className="w-24 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <span className="text-sm font-semibold text-gray-700 min-w-[30px]">
                {speedMultiplier}x
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        .slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}