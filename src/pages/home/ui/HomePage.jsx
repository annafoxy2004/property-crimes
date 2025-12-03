import React, { useState } from "react";
import { Layout, Button, Badge, ConfigProvider, Tooltip } from "antd";
import {
  HistoryOutlined,
  BookOutlined,
  GithubOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import { QuestionCard } from "../../../features/questionnaire";
import { ResultCard } from "../../../features/result";
import { HistoryPanel } from "../../../features/history";
import { DecisionTreeGraph } from "../../../widgets/decision-tree-graph";
import { StatisticsWidget } from "../../../widgets/statistics";
import { useSessionStore } from "../../../entities/session";
import { theme } from "../../../shared/config/theme";
import "./HomePage.css";

const { Header, Content, Footer } = Layout;

export const HomePage = () => {
  const [historyOpen, setHistoryOpen] = useState(false);
  const { history, isComplete } = useSessionStore();

  return (
    <ConfigProvider theme={theme}>
      <Layout className="home-page">
        <Header className="home-page__header">
          <div className="home-page__logo">
            <BookOutlined className="home-page__logo-icon" />
            <span className="home-page__logo-text">
              Квалификация преступлений
            </span>
          </div>

          <div className="home-page__actions">
            <Tooltip title="История квалификаций">
              <Badge count={history.length} size="small" offset={[-5, 5]}>
                <Button
                  type="text"
                  icon={<HistoryOutlined />}
                  onClick={() => setHistoryOpen(true)}
                  className="home-page__action-btn"
                >
                  История
                </Button>
              </Badge>
            </Tooltip>
          </div>
        </Header>

        <Content className="home-page__content">
          <div className="home-page__hero">
            <h1 className="home-page__title">
              Система квалификации преступлений против собственности
            </h1>
            <p className="home-page__subtitle">
              Статьи 205–212 Уголовного кодекса Кыргызской Республики
            </p>
          </div>

          <div className="home-page__main">
            <div className="home-page__questionnaire">
              {!isComplete ? <QuestionCard /> : <ResultCard />}
            </div>

            <div className="home-page__sidebar">
              <DecisionTreeGraph />
              <StatisticsWidget />
            </div>
          </div>
        </Content>

        <Footer className="home-page__footer">
          <div className="home-page__footer-content">
            <span>
              © {new Date().getFullYear()} Система квалификации преступлений
              против собственности
            </span>
            <span className="home-page__footer-divider">•</span>
            <span>УК КР</span>
          </div>
        </Footer>

        <HistoryPanel
          open={historyOpen}
          onClose={() => setHistoryOpen(false)}
        />
      </Layout>
    </ConfigProvider>
  );
};
