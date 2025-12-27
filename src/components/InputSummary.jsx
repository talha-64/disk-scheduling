export default function InputSummary({
  diskSize,
  head,
  queue,
  direction,
  algorithm,
}) {
  return (
    <div className="border p-4 mb-4">
      <h3 className="font-bold mb-2">Input Parameters</h3>

      <table className="w-full border-collapse text-sm">
        <tbody>
          <tr>
            <td className="border px-2 py-1 font-semibold">Algorithm</td>
            <td className="border px-2 py-1">{algorithm}</td>
          </tr>
          <tr>
            <td className="border px-2 py-1 font-semibold">Disk Size</td>
            <td className="border px-2 py-1">{diskSize}</td>
          </tr>
          <tr>
            <td className="border px-2 py-1 font-semibold">
              Initial Head Position
            </td>
            <td className="border px-2 py-1">{head}</td>
          </tr>
          <tr>
            <td className="border px-2 py-1 font-semibold">Request Queue</td>
            <td className="border px-2 py-1">{queue}</td>
          </tr>
          <tr>
            <td className="border px-2 py-1 font-semibold">Direction</td>
            <td className="border px-2 py-1">{direction}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
