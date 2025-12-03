import React from "react";
import { Card, Radio, Button, Checkbox, Space, Tooltip } from "antd";
import {
  ArrowLeftOutlined,
  InfoCircleOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import { useSessionStore } from "../../../entities/session";
import { StepIndicator } from "../../../shared/ui";
import "./QuestionCard.css";

export const QuestionCard = () => {
  const {
    currentNode,
    answers,
    selectOption,
    goBack,
    isComplete,
    selectedOptions,
    setSelectedOptions,
    completeWithQualifiers,
  } = useSessionStore();

  if (isComplete) return null;

  const handleSingleSelect = (option) => {
    selectOption(option, currentNode.id);
  };

  const handleMultiSelect = (checkedValues) => {
    // Если выбран "basic", снять остальные
    if (checkedValues.includes("basic") && !selectedOptions.includes("basic")) {
      setSelectedOptions(["basic"]);
    } else if (checkedValues.length > 1 && checkedValues.includes("basic")) {
      setSelectedOptions(checkedValues.filter((v) => v !== "basic"));
    } else {
      setSelectedOptions(checkedValues);
    }
  };

  const handleSubmitQualifiers = () => {
    if (currentNode.calculateResult && selectedOptions.length > 0) {
      completeWithQualifiers(currentNode.calculateResult);
    }
  };

  const totalSteps = 5;
  const currentStep = currentNode.step || 1;
  const stepName = currentNode.stepName || "Опрос";

  return (
    <div className="question-card-wrapper">
      <StepIndicator
        currentStep={currentStep}
        totalSteps={totalSteps}
        stepName={stepName}
      />

      <Card className="question-card" variant="borderless">
        <div className="question-card__header">
          {answers.length > 0 && (
            <Button
              type="text"
              icon={<ArrowLeftOutlined />}
              onClick={goBack}
              className="question-card__back-btn"
            >
              Назад
            </Button>
          )}
          <span className="question-card__step-badge">
            Вопрос {answers.length + 1}
          </span>
        </div>

        <h2 className="question-card__question">{currentNode.question}</h2>

        {currentNode.hint && (
          <div className="question-card__hint">
            <InfoCircleOutlined />
            <span>{currentNode.hint}</span>
          </div>
        )}

        <div className="question-card__options">
          {currentNode.multiSelect ? (
            <>
              <Checkbox.Group
                value={selectedOptions}
                onChange={handleMultiSelect}
                className="question-card__checkbox-group"
              >
                <Space
                  orientation="vertical"
                  size="middle"
                  style={{ width: "100%" }}
                >
                  {currentNode.options.map((option) => (
                    <Checkbox
                      key={option.value}
                      value={option.value}
                      className="question-card__checkbox"
                    >
                      {option.label}
                    </Checkbox>
                  ))}
                </Space>
              </Checkbox.Group>

              <Button
                type="primary"
                size="large"
                icon={<CheckCircleOutlined />}
                onClick={handleSubmitQualifiers}
                disabled={selectedOptions.length === 0}
                className="question-card__submit-btn"
              >
                Определить квалификацию
              </Button>
            </>
          ) : (
            <Radio.Group
              key={currentNode.id}
              className="question-card__radio-group"
              onChange={(e) => {
                const option = currentNode.options.find(
                  (o) => o.value === e.target.value
                );
                if (option) handleSingleSelect(option);
              }}
            >
              <Space
                orientation="vertical"
                size="middle"
                style={{ width: "100%" }}
              >
                {currentNode.options.map((option) => (
                  <Tooltip
                    key={option.value}
                    title={option.result?.conclusion || null}
                    placement="right"
                  >
                    <Radio.Button
                      value={option.value}
                      className="question-card__radio-option"
                    >
                      <span className="question-card__option-label">
                        {option.label}
                      </span>
                      {option.result && (
                        <span className="question-card__option-result">
                          →{" "}
                          {option.result.article !== "none"
                            ? `ст. ${option.result.article}`
                            : "Нет состава"}
                        </span>
                      )}
                    </Radio.Button>
                  </Tooltip>
                ))}
              </Space>
            </Radio.Group>
          )}
        </div>
      </Card>
    </div>
  );
};
