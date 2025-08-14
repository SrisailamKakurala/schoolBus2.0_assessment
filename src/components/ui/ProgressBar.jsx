export default function ProgressBar({ progress, currentIndex, totalPoints }) {
  return (
    <div className="absolute lg:top-4 top-2 left-6 right-20 z-[1000]">
      <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200/50 p-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Route Progress</span>
          <span className="text-sm text-gray-600">
            {currentIndex + 1} / {totalPoints}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 relative overflow-hidden">
          <div 
            className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-300 ease-out shadow-sm"
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
        </div>
        <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
          <span>Start</span>
          <span>{Math.round(progress)}%</span>
          <span>Destination</span>
        </div>
      </div>
    </div>
  );
}