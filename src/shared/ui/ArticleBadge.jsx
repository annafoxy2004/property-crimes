import React from "react";
import { Tag } from "antd";
import { articleColors } from "../config/theme";
import "./ArticleBadge.css";

const articleNames = {
  205: "Кража",
  "205-1": "Скотокрадство",
  206: "Грабёж",
  207: "Разбой",
  208: "Вымогательство",
  209: "Мошенничество",
  "209-1": "Компьютерное мошенничество",
  210: "Присвоение/растрата",
  211: "Угон",
  212: "Самовольное занятие земли",
  216: "Имущественный ущерб",
  none: "Состав отсутствует",
};

export const ArticleBadge = ({ article, part = null, size = "default" }) => {
  const color = articleColors[article] || articleColors.none;
  const name = articleNames[article] || "Неизвестно";

  return (
    <div className={`article-badge article-badge--${size}`}>
      <Tag color={color} className="article-badge__tag">
        {article !== "none"
          ? `ст. ${article}${part ? ` ч.${part}` : ""} УК КР`
          : "Нет состава"}
      </Tag>
      <span className="article-badge__name">{name}</span>
    </div>
  );
};
