import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { useSessionStore } from "../../../entities/session";
import { articleColors } from "../../../shared/config/theme";
import "./DecisionTreeGraph.css";

// Данные для D3 визуализации пройденного пути
const buildPathData = (answers, result) => {
  const nodes = [];
  const links = [];

  answers.forEach((answer, index) => {
    nodes.push({
      id: `node_${index}`,
      name:
        answer.question.length > 40
          ? answer.question.substring(0, 40) + "..."
          : answer.question,
      fullQuestion: answer.question,
      answer: answer.answer,
      type: "question",
    });

    if (index > 0) {
      links.push({
        source: `node_${index - 1}`,
        target: `node_${index}`,
        label: answers[index - 1].answer,
      });
    }
  });

  if (result) {
    const resultId = `result_${nodes.length}`;
    nodes.push({
      id: resultId,
      name: result.conclusion,
      type: "result",
      article: result.article,
    });

    if (answers.length > 0) {
      links.push({
        source: `node_${answers.length - 1}`,
        target: resultId,
        label: answers[answers.length - 1].answer,
      });
    }
  }

  return { nodes, links };
};

export const DecisionTreeGraph = () => {
  const svgRef = useRef(null);
  const containerRef = useRef(null);
  const { answers, result, isComplete } = useSessionStore();
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: Math.max(300, answers.length * 80 + 100),
        });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [answers.length]);

  useEffect(() => {
    if (!svgRef.current || answers.length === 0) return;

    const { nodes, links } = buildPathData(answers, result);
    const { width, height } = dimensions;

    // Очистка SVG
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3
      .select(svgRef.current)
      .attr("width", width)
      .attr("height", height);

    // Градиент для связей
    const defs = svg.append("defs");

    const gradient = defs
      .append("linearGradient")
      .attr("id", "link-gradient")
      .attr("gradientUnits", "userSpaceOnUse");

    gradient.append("stop").attr("offset", "0%").attr("stop-color", "#1a365d");

    gradient
      .append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "#b7791f");

    // Стрелка маркер
    defs
      .append("marker")
      .attr("id", "arrowhead")
      .attr("viewBox", "-0 -5 10 10")
      .attr("refX", 8)
      .attr("refY", 0)
      .attr("orient", "auto")
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .append("path")
      .attr("d", "M 0,-5 L 10,0 L 0,5")
      .attr("fill", "#b7791f");

    const g = svg.append("g").attr("transform", `translate(${width / 2}, 40)`);

    // Позиционирование узлов вертикально
    const nodeSpacing = 80;
    nodes.forEach((node, i) => {
      node.x = 0;
      node.y = i * nodeSpacing;
    });

    // Отрисовка связей
    const linkGroup = g
      .selectAll(".link")
      .data(links)
      .enter()
      .append("g")
      .attr("class", "link-group");

    linkGroup
      .append("path")
      .attr("class", "tree-link")
      .attr("d", (d, i) => {
        const sourceNode = nodes.find((n) => n.id === d.source);
        const targetNode = nodes.find((n) => n.id === d.target);
        return `M ${sourceNode.x} ${sourceNode.y + 25} 
                C ${sourceNode.x} ${(sourceNode.y + targetNode.y) / 2 + 25},
                  ${targetNode.x} ${(sourceNode.y + targetNode.y) / 2 + 25},
                  ${targetNode.x} ${targetNode.y - 25}`;
      })
      .attr("fill", "none")
      .attr("stroke", "url(#link-gradient)")
      .attr("stroke-width", 2)
      .attr("marker-end", "url(#arrowhead)")
      .style("opacity", 0)
      .transition()
      .delay((d, i) => i * 200)
      .duration(500)
      .style("opacity", 1);

    // Лейблы на связях
    linkGroup
      .append("text")
      .attr("class", "link-label")
      .attr("x", (d) => {
        const sourceNode = nodes.find((n) => n.id === d.source);
        return sourceNode.x + 10;
      })
      .attr("y", (d, i) => {
        const sourceNode = nodes.find((n) => n.id === d.source);
        const targetNode = nodes.find((n) => n.id === d.target);
        return (sourceNode.y + targetNode.y) / 2 + 10;
      })
      .text((d) =>
        d.label.length > 20 ? d.label.substring(0, 20) + "..." : d.label
      )
      .attr("fill", "#4a5568")
      .attr("font-size", "11px")
      .attr("font-weight", "500")
      .style("opacity", 0)
      .transition()
      .delay((d, i) => i * 200 + 250)
      .duration(300)
      .style("opacity", 1);

    // Отрисовка узлов
    const nodeGroup = g
      .selectAll(".node")
      .data(nodes)
      .enter()
      .append("g")
      .attr("class", "node-group")
      .attr("transform", (d) => `translate(${d.x}, ${d.y})`);

    // Круги узлов
    nodeGroup
      .append("circle")
      .attr("r", 0)
      .attr("fill", (d) => {
        if (d.type === "result") {
          return articleColors[d.article] || articleColors.none;
        }
        return "#1a365d";
      })
      .attr("stroke", "#fff")
      .attr("stroke-width", 3)
      .style("filter", "drop-shadow(0 2px 4px rgba(0,0,0,0.2))")
      .transition()
      .delay((d, i) => i * 200)
      .duration(400)
      .attr("r", (d) => (d.type === "result" ? 30 : 20));

    // Номера шагов внутри кругов
    nodeGroup
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "0.35em")
      .attr("fill", "#fff")
      .attr("font-size", (d) => (d.type === "result" ? "14px" : "12px"))
      .attr("font-weight", "bold")
      .text((d, i) => (d.type === "result" ? "✓" : i + 1))
      .style("opacity", 0)
      .transition()
      .delay((d, i) => i * 200 + 200)
      .duration(300)
      .style("opacity", 1);

    // Текстовые лейблы узлов
    nodeGroup
      .append("text")
      .attr("class", "node-label")
      .attr("x", 35)
      .attr("y", 0)
      .attr("dy", "0.35em")
      .attr("fill", (d) =>
        d.type === "result" ? articleColors[d.article] || "#2d3748" : "#2d3748"
      )
      .attr("font-size", (d) => (d.type === "result" ? "14px" : "12px"))
      .attr("font-weight", (d) => (d.type === "result" ? "600" : "500"))
      .text((d) => d.name)
      .style("opacity", 0)
      .transition()
      .delay((d, i) => i * 200 + 300)
      .duration(300)
      .style("opacity", 1);
  }, [answers, result, dimensions]);

  if (answers.length === 0) {
    return (
      <div className="decision-tree-graph decision-tree-graph--empty">
        <div className="decision-tree-graph__placeholder">
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="30" r="15" fill="#e2e8f0" />
            <line
              x1="60"
              y1="45"
              x2="35"
              y2="75"
              stroke="#e2e8f0"
              strokeWidth="3"
            />
            <line
              x1="60"
              y1="45"
              x2="85"
              y2="75"
              stroke="#e2e8f0"
              strokeWidth="3"
            />
            <circle cx="35" cy="90" r="12" fill="#e2e8f0" />
            <circle cx="85" cy="90" r="12" fill="#e2e8f0" />
          </svg>
          <p>Граф решений появится после начала опроса</p>
        </div>
      </div>
    );
  }

  return (
    <div className="decision-tree-graph" ref={containerRef}>
      <h3 className="decision-tree-graph__title">
        Путь квалификации
        {isComplete && (
          <span className="decision-tree-graph__complete-badge">Завершён</span>
        )}
      </h3>
      <div className="decision-tree-graph__container">
        <svg ref={svgRef} className="decision-tree-graph__svg" />
      </div>
    </div>
  );
};
