import React from "react";
import "./StepIndicator.css";

export const StepIndicator = ({ currentStep, totalSteps, stepName }) => {
  return (
    <div className="step-indicator">
      <div className="step-indicator__progress">
        <div
          className="step-indicator__bar"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        />
      </div>
      <div className="step-indicator__info">
        <span className="step-indicator__number">
          Шаг {currentStep} из {totalSteps}
        </span>
        <span className="step-indicator__name">{stepName}</span>
      </div>
    </div>
  );
};
