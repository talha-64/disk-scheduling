export default function InputPanel({
  diskSize,
  setDiskSize,
  head,
  setHead,
  queue,
  setQueue,
  direction,
  setDirection,
  algorithm,
}) {
  const needsDirection = ["SCAN", "C-SCAN", "LOOK", "C-LOOK"].includes(
    algorithm
  );

  return (
    <div className="card">
      <h2 className="section-title">Input Parameters</h2>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label>Disk Size</label>
          <input
            type="number"
            className="border px-2 py-1 rounded w-full"
            value={diskSize}
            onChange={(e) => setDiskSize(+e.target.value)}
          />
        </div>

        <div>
          <label>Initial Head Position</label>
          <input
            type="number"
            className="border px-2 py-1 rounded w-full"
            value={head}
            onChange={(e) => setHead(+e.target.value)}
          />
        </div>

        <div className="col-span-2">
          <label>Request Queue</label>
          <input
            type="text"
            className="border px-2 py-1 rounded w-full"
            value={queue}
            onChange={(e) => setQueue(e.target.value)}
            placeholder="e.g. 82,170,43,140"
          />
        </div>

        <div>
          <label>Direction</label>
          <select
            className={`border px-2 py-1 rounded w-full ${
              !needsDirection ? "bg-gray-100 text-gray-400" : ""
            }`}
            value={direction}
            onChange={(e) => setDirection(e.target.value)}
            disabled={!needsDirection}
          >
            <option value="LEFT">LEFT</option>
            <option value="RIGHT">RIGHT</option>
          </select>

          {!needsDirection && (
            <p className="text-xs text-gray-500 mt-1">
              Direction not required for this algorithm
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
