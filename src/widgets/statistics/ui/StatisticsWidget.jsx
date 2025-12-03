import React, { useMemo } from "react";
import { Card, Empty } from "antd";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useSessionStore } from "../../../entities/session";
import { articleColors } from "../../../shared/config/theme";
import "./StatisticsWidget.css";

const articleNames = {
  205: "Кража",
  "205-1": "Скотокрадство",
  206: "Грабёж",
  207: "Разбой",
  208: "Вымогательство",
  209: "Мошенничество",
  "209-1": "Комп. мошенничество",
  210: "Присвоение/растрата",
  211: "Угон",
  212: "Самов. занятие земли",
  216: "Имущ. ущерб",
  none: "Нет состава",
};

export const StatisticsWidget = () => {
  const { history } = useSessionStore();

  const stats = useMemo(() => {
    if (history.length === 0) return null;

    const articleCounts = {};
    const partCounts = {};

    history.forEach((session) => {
      const article = session.result.article;
      articleCounts[article] = (articleCounts[article] || 0) + 1;

      if (session.result.part) {
        const key = `ч.${session.result.part}`;
        partCounts[key] = (partCounts[key] || 0) + 1;
      }
    });

    const pieData = Object.entries(articleCounts)
      .map(([article, count]) => ({
        name: articleNames[article] || article,
        value: count,
        article,
        color: articleColors[article] || "#718096",
      }))
      .sort((a, b) => b.value - a.value);

    const barData = Object.entries(partCounts)
      .map(([part, count]) => ({
        name: part,
        count,
      }))
      .sort((a, b) => {
        const partA = parseInt(a.name.replace("ч.", ""));
        const partB = parseInt(b.name.replace("ч.", ""));
        return partA - partB;
      });

    return { pieData, barData, total: history.length };
  }, [history]);

  if (!stats || history.length === 0) {
    return (
      <Card
        className="statistics-widget statistics-widget--empty"
        variant="borderless"
      >
        <h3 className="statistics-widget__title">Статистика</h3>
        <Empty
          description="Статистика появится после сохранения результатов"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </Card>
    );
  }

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="statistics-widget__tooltip">
          <p className="statistics-widget__tooltip-name">{data.name}</p>
          <p className="statistics-widget__tooltip-value">
            {data.value || data.count} (
            {Math.round(((data.value || data.count) / stats.total) * 100)}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="statistics-widget" variant="borderless">
      <h3 className="statistics-widget__title">
        Статистика квалификаций
        <span className="statistics-widget__total">Всего: {stats.total}</span>
      </h3>

      <div className="statistics-widget__charts">
        <div className="statistics-widget__chart">
          <h4>По статьям УК КР</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={stats.pieData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                paddingAngle={2}
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {stats.pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                layout="horizontal"
                align="center"
                verticalAlign="bottom"
                wrapperStyle={{ fontSize: "10px", paddingTop: "10px" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {stats.barData.length > 0 && (
          <div className="statistics-widget__chart">
            <h4>По частям статей</h4>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart
                data={stats.barData}
                margin={{ top: 5, right: 5, bottom: 5, left: -10 }}
              >
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis
                  allowDecimals={false}
                  tick={{ fontSize: 10 }}
                  width={30}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="count"
                  fill="#1a365d"
                  radius={[4, 4, 0, 0]}
                  animationBegin={0}
                  animationDuration={800}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </Card>
  );
};
