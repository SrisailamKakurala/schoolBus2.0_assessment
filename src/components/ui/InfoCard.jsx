import { X, MapPin, Clock, Gauge, Calendar } from 'lucide-react';

export default function InfoCard({ 
  lat, 
  lng, 
  elapsedTime, 
  timestamp, 
  speed, 
  eta, 
  onClose,
  address = "Fetching location..."
}) {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200/50 p-5 min-w-[280px] max-w-[320px] mt-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <h3 className="font-semibold text-gray-800">Vehicle Status</h3>
        </div>
        {onClose && (
          <button 
            onClick={onClose} 
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center"
          >
            <X size={16} className="text-gray-500" />
          </button>
        )}
      </div>

      {/* Location Info */}
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <MapPin size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-gray-500">Current Location</p>
            <p className="text-xs font-mono text-gray-700 break-all">
              {lat?.toFixed(6)}, {lng?.toFixed(6)}
            </p>
            <p className="text-sm text-gray-800 mt-1">{address}</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200">
          {elapsedTime && (
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-orange-600" />
              <div>
                <p className="text-xs text-gray-500">Elapsed</p>
                <p className="text-sm font-semibold text-gray-800">{elapsedTime}</p>
              </div>
            </div>
          )}
          
          {speed !== undefined && (
            <div className="flex items-center gap-2">
              <Gauge size={14} className="text-green-600" />
              <div>
                <p className="text-xs text-gray-500">Speed</p>
                <p className="text-sm font-semibold text-gray-800">{speed} km/h</p>
              </div>
            </div>
          )}
        </div>

        {timestamp && (
          <div className="flex items-center gap-2 pt-2 border-t border-gray-200">
            <Calendar size={14} className="text-purple-600" />
            <div>
              <p className="text-xs text-gray-500">Last Updated</p>
              <p className="text-sm font-medium text-gray-800">{timestamp}</p>
            </div>
          </div>
        )}

        {eta !== undefined && eta > 0 && (
          <div className="bg-blue-50 rounded-lg p-3 mt-3">
            <p className="text-xs text-blue-600 font-medium">ETA to Destination</p>
            <p className="text-lg font-bold text-blue-800">{Math.ceil(eta)} min</p>
          </div>
        )}
      </div>
    </div>
  );
}