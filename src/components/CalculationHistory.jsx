import { useEffect, useRef } from "react";

export default function CalculationHistory({ steps, currentStep }) {
  const containerRef = useRef(null);

  // Auto-scroll to bottom when step changes
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [currentStep]);

  if (!steps || steps.length === 0) return null;

  return (
    <div className="card bg-gray-50">
      <h2 className="section-title">Calculation Process (Step-wise)</h2>

      <div
        ref={containerRef}
        className="calculation-container border p-2 text-sm space-y-3 font-mono bg-white"
      >
        {steps.slice(0, currentStep + 1).map((step) => {
          const previousTotal = step.totalDistance - step.distanceMoved;

          return (
            <div key={step.stepNumber} className="border-b pb-2">
              <p className="font-semibold">Step {step.stepNumber}</p>

              <p>Current Head = {step.currentHead}</p>

              <p>Next Request = {step.nextRequest}</p>

              <p>
                Distance = |{step.nextRequest} − {step.currentHead}| ={" "}
                {step.distanceMoved}
              </p>

              <p>
                Total Seek ={previousTotal} + {step.distanceMoved}={" "}
                {step.totalDistance}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
