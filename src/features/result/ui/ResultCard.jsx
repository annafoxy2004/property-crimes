import React, { useState } from "react";
import { Card, Button, Input, Divider, Timeline, Modal, message } from "antd";
import {
  SaveOutlined,
  ReloadOutlined,
  FileTextOutlined,
  CheckCircleFilled,
  ExclamationCircleFilled,
  ShareAltOutlined,
  PrinterOutlined,
} from "@ant-design/icons";
import { useSessionStore } from "../../../entities/session";
import { articlesInfo } from "../../../entities/decision-tree";
import { ArticleBadge } from "../../../shared/ui";
import { articleColors } from "../../../shared/config/theme";
import "./ResultCard.css";

const { TextArea } = Input;

export const ResultCard = () => {
  const { result, answers, isComplete, reset, saveSession } = useSessionStore();
  const [notes, setNotes] = useState("");
  const [showSaveModal, setShowSaveModal] = useState(false);

  if (!isComplete || !result) return null;

  const articleInfo = articlesInfo[result.article];
  const isNegativeResult = result.article === "none";

  const handleSave = () => {
    saveSession(notes);
    message.success("Результат сохранён в историю");
    setShowSaveModal(false);
    setNotes("");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    const text = `Квалификация преступления:\n${result.conclusion}\n\nРезультат получен с помощью системы квалификации преступлений против собственности (УК КР)`;

    if (navigator.share) {
      try {
        await navigator.share({ title: "Квалификация преступления", text });
      } catch (err) {
        // Пользователь отменил
      }
    } else {
      navigator.clipboard.writeText(text);
      message.success("Скопировано в буфер обмена");
    }
  };

  return (
    <div className="result-card-wrapper">
      <Card
        className={`result-card ${
          isNegativeResult ? "result-card--negative" : ""
        }`}
        variant="borderless"
      >
        <div className="result-card__icon">
          {isNegativeResult ? (
            <ExclamationCircleFilled
              style={{ color: "#a0aec0", fontSize: "3.5rem" }}
            />
          ) : (
            <CheckCircleFilled
              style={{
                color: articleColors[result.article],
                fontSize: "3.5rem",
              }}
            />
          )}
        </div>

        <h2 className="result-card__title">
          {isNegativeResult
            ? "Состав не установлен"
            : "Квалификация определена"}
        </h2>

        <div className="result-card__article">
          <ArticleBadge
            article={result.article}
            part={result.part}
            size="large"
          />
        </div>

        <p className="result-card__conclusion">{result.conclusion}</p>

        {articleInfo && (
          <div className="result-card__info">
            <h4>{articleInfo.title}</h4>
            <p>{articleInfo.description}</p>
            {result.part && articleInfo.parts[result.part] && (
              <p className="result-card__part-info">
                <strong>Часть {result.part}:</strong>{" "}
                {articleInfo.parts[result.part]}
              </p>
            )}
          </div>
        )}

        {result.recommendation && (
          <div className="result-card__recommendation">
            <FileTextOutlined />
            <span>{result.recommendation}</span>
          </div>
        )}

        {result.qualifiers &&
          result.qualifiers.length > 0 &&
          !result.qualifiers.includes("basic") && (
            <div className="result-card__qualifiers">
              <h4>Установленные квалифицирующие признаки:</h4>
              <ul>
                {result.qualifiers
                  .filter((q) => q !== "basic")
                  .map((q, i) => (
                    <li key={i}>{getQualifierLabel(q)}</li>
                  ))}
              </ul>
            </div>
          )}

        <Divider />

        <div className="result-card__path">
          <h4>Путь квалификации</h4>
          <Timeline
            items={answers.map((answer, index) => ({
              color: "#1a365d",
              children: (
                <div className="result-card__timeline-item">
                  <span className="result-card__timeline-question">
                    {answer.question}
                  </span>
                  <span className="result-card__timeline-answer">
                    → {answer.answer}
                  </span>
                </div>
              ),
            }))}
          />
        </div>

        <div className="result-card__actions">
          <Button
            type="primary"
            icon={<SaveOutlined />}
            onClick={() => setShowSaveModal(true)}
            size="large"
          >
            Сохранить
          </Button>
          <Button
            icon={<ShareAltOutlined />}
            onClick={handleShare}
            size="large"
          >
            Поделиться
          </Button>
          <Button icon={<PrinterOutlined />} onClick={handlePrint} size="large">
            Печать
          </Button>
          <Button icon={<ReloadOutlined />} onClick={reset} size="large">
            Новый опрос
          </Button>
        </div>
      </Card>

      <Modal
        title="Сохранить результат"
        open={showSaveModal}
        onOk={handleSave}
        onCancel={() => setShowSaveModal(false)}
        okText="Сохранить"
        cancelText="Отмена"
      >
        <p>Добавьте заметки к результату (опционально):</p>
        <TextArea
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Например: ФИО подозреваемого, номер дела, особые обстоятельства..."
        />
      </Modal>
    </div>
  );
};

// Хелпер для получения читаемых названий квалификаторов
function getQualifierLabel(value) {
  const labels = {
    significant_damage: "С причинением значительного ущерба",
    group_conspiracy: "Группой лиц по предварительному сговору",
    penetration: "С проникновением в жилище, помещение, хранилище",
    ict: "С использованием информационно-коммуникационных технологий",
    large_scale: "В крупном размере",
    organized_group: "Организованной группой",
    extra_large_scale: "В особо крупном размере",
    official_position: "Лицом с использованием служебного положения",
    weapon:
      "С применением оружия или предметов, используемых в качестве оружия",
    severe_harm: "С причинением тяжкого вреда здоровью",
    violence: "С применением насилия",
  };
  return labels[value] || value;
}
