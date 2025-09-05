"use client";

import { useEffect, useState } from "react";
import {
  CircularProgressbarWithChildren,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import PropTypes from "prop-types";

export default function CircularStatus({ status, data }) {
  const [progress, setProgress] = useState(0); // animated value

  // pick base value depending on status
  let targetValue = 0;
  if (status === "High") {
    targetValue = 90;
  } else if (status === "Medium") {
    targetValue = 66;
  } else {
    targetValue = 33;
  }

  useEffect(() => {
    let start = 0;
    const duration = 1000; // ms
    const stepTime = 15; // ms
    const step = (targetValue / duration) * stepTime;

    const timer = setInterval(() => {
      start += step;
      if (start >= targetValue) {
        start = targetValue;
        clearInterval(timer);
      }
      setProgress(Math.floor(start));
    }, stepTime);

    return () => clearInterval(timer);
  }, [targetValue]);

  const getColor = () => {
    switch (status) {
      case "High":
        return "#22c55e"; // green
      case "Medium":
        return "#FFD32C"; // yellow
      case "Low":
        return "#ef4444"; // red
      default:
        return "#6b7280"; // gray
    }
  };

  return (
    <div className="w-32 h-32">
      <CircularProgressbarWithChildren
        value={progress}
        styles={buildStyles({
          pathTransitionDuration: 0.15,
          pathColor: getColor(),
          trailColor: "#e5e7eb",
        })}
      >
        {/* Custom data inside */}
        <div className="flex flex-col items-center justify-center text-center">
          {data && (
            <span className="text-5xl font-semibold text-[#111827]">
              {data.charAt(0)} {/* 👈 Only show first letter */}
            </span>
          )}
        </div>
      </CircularProgressbarWithChildren>
    </div>
  );
}

CircularStatus.propTypes = {
  status: PropTypes.oneOf(["High", "Medium", "Low"]).isRequired,
  data: PropTypes.string,
};
