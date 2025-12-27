import { useEffect, useState } from "react";

import InputPanel from "../components/InputPanel";
import AlgorithmSelector from "../components/AlgorithmSelector";
import AlgorithmDescription from "../components/AlgorithmDescription";
import ControlPanel from "../components/ControlPanel";
import DiskHeadChart from "../components/DiskHeadChart";
import StepTable from "../components/StepTable";
import ComparisonPanel from "../components/ComparisonPanel";
import ExportButtons from "../components/ExportButtons";
import InputSummary from "../components/InputSummary";
import CalculationPanel from "../components/CalculationPanel";
import CalculationHistory from "../components/CalculationHistory";

import { fcfs } from "../algorithms/fcfs";
import { sstf } from "../algorithms/sstf";
import { scan } from "../algorithms/scan";
import { cscan } from "../algorithms/cscan";
import { look } from "../algorithms/look";
import { clook } from "../algorithms/clook";

/* ---------------- ALGORITHM MAP ---------------- */
const algorithmMap = {
  FCFS: fcfs,
  SSTF: sstf,
  SCAN: scan,
  "C-SCAN": cscan,
  LOOK: look,
  "C-LOOK": clook,
};

const DIRECTION_ALGOS = ["SCAN", "C-SCAN", "LOOK", "C-LOOK"];

export default function Simulator() {
  /* ---------------- INPUT STATE ---------------- */
  const [diskSize, setDiskSize] = useState(200);
  const [head, setHead] = useState(50);
  const [queue, setQueue] = useState("82,170,43,140,24,16,190");
  const [direction, setDirection] = useState("RIGHT");

  /* ---------------- ALGORITHM STATE ---------------- */
  const [algorithm, setAlgorithm] = useState("FCFS");
  const [result, setResult] = useState(null);

  /* ---------------- ANIMATION STATE ---------------- */
  const [currentStep, setCurrentStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  /* ---------------- COMPARISON STATE ---------------- */
  const [comparisonResults, setComparisonResults] = useState([]);

  /* ---------------- RUN SIMULATION ---------------- */
  const runSimulation = () => {
    const requests = queue
      .split(",")
      .map(Number)
      .filter((n) => !isNaN(n));

    const algoFn = algorithmMap[algorithm];
    if (!algoFn) return;

    /* ---- build input safely ---- */
    const input = {
      requests,
      head,
      diskSize,
    };

    if (DIRECTION_ALGOS.includes(algorithm)) {
      input.direction = direction;
    }

    const output = algoFn(input);

    setResult(output);
    setCurrentStep(0);
    setPlaying(false);

    /* -------- BUILD COMPARISON DATA -------- */
    const comparisons = Object.entries(algorithmMap).map(([name, fn]) => {
      const compareInput = {
        requests,
        head,
        diskSize,
      };

      if (DIRECTION_ALGOS.includes(name)) {
        compareInput.direction = direction;
      }

      const r = fn(compareInput);

      return {
        name,
        totalSeek: r.totalSeek,
        averageSeek: r.averageSeek,
      };
    });

    setComparisonResults(comparisons);
  };

  /* ---------------- AUTO PLAY (SAFE) ---------------- */
  useEffect(() => {
    if (!playing || !result) return;

    const timer = setTimeout(() => {
      setCurrentStep((prev) => {
        if (prev >= result.steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1500); // slow & examiner-friendly

    return () => clearTimeout(timer);
  }, [playing, currentStep, result]);

  /* ---------------- STEP CONTROLS ---------------- */
  const nextStep = () => {
    if (result && currentStep < result.steps.length - 1) {
      setCurrentStep((s) => s + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((s) => s - 1);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Disk Scheduling Algorithm Simulator
      </h1>

      {/* -------- INPUTS (NOT IN PDF) -------- */}
      <div className="no-print space-y-4">
        <InputPanel
          diskSize={diskSize}
          setDiskSize={setDiskSize}
          head={head}
          setHead={setHead}
          queue={queue}
          setQueue={setQueue}
          direction={direction}
          setDirection={setDirection}
          algorithm={algorithm}
        />

        <AlgorithmSelector selected={algorithm} onChange={setAlgorithm} />

        <AlgorithmDescription algorithm={algorithm} />

        <button
          onClick={runSimulation}
          className="px-6 py-2 bg-green-600 text-white rounded shadow"
        >
          Run Simulation
        </button>
      </div>

      {/* ================= PDF CONTENT ================= */}
      <div id="report" className="mt-6 space-y-6">
        {result && (
          <>
            <InputSummary
              diskSize={diskSize}
              head={head}
              queue={queue}
              direction={
                DIRECTION_ALGOS.includes(algorithm) ? direction : "Not Required"
              }
              algorithm={algorithm}
            />

            <h2 className="font-bold text-lg">
              {algorithm} – Step-by-Step Execution
            </h2>

            {/* -------- CONTROLS (NOT IN PDF) -------- */}
            <div className="no-print">
              <ControlPanel
                playing={playing}
                onPlayPause={() => setPlaying((p) => !p)}
                onNext={nextStep}
                onPrev={prevStep}
              />
            </div>

            <DiskHeadChart steps={result.steps} currentStep={currentStep} />

            <StepTable steps={result.steps} currentStep={currentStep} />

            <CalculationHistory
              steps={result.steps}
              currentStep={currentStep}
            />

            <CalculationPanel step={result.steps[currentStep]} />

            <div className="border p-4 rounded bg-gray-50">
              <p>
                <strong>Total Seek Distance:</strong> {result.totalSeek}
              </p>
              <p>
                <strong>Average Seek Time:</strong>{" "}
                {result.averageSeek.toFixed(2)}
              </p>
            </div>
          </>
        )}

        {comparisonResults.length > 0 && (
          <ComparisonPanel results={comparisonResults} />
        )}
      </div>

      {/* -------- EXPORT (NOT IN PDF) -------- */}
      {result && (
        <div className="no-print">
          <ExportButtons algorithm={algorithm} mode="single" />
        </div>
      )}
    </div>
  );
}
