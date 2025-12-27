export default function ControlPanel({ playing, onPlayPause, onNext, onPrev }) {
  return (
    <div className="card flex gap-4 justify-center">
      <button
        onClick={onPlayPause}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        {playing ? "Pause" : "Play"}
      </button>
      <button
        onClick={onPrev}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Previous
      </button>
      <button
        onClick={onNext}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Next
      </button>
    </div>
  );
}
