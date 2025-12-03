import React from "react";
import { Card } from "antd";
import "./AnimatedCard.css";

export const AnimatedCard = ({
  children,
  className = "",
  delay = 0,
  ...props
}) => {
  return (
    <Card
      className={`animated-card ${className}`}
      style={{ animationDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </Card>
  );
};
