import React, { useState, useEffect } from "react";
import {
  Drawer,
  List,
  Button,
  Empty,
  Popconfirm,
  Tag,
  Typography,
  Space,
  message,
} from "antd";
import {
  HistoryOutlined,
  DeleteOutlined,
  EyeOutlined,
  ClearOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import "dayjs/locale/ru";
import relativeTime from "dayjs/plugin/relativeTime";
import { useSessionStore } from "../../../entities/session";
import { ArticleBadge } from "../../../shared/ui";
import "./HistoryPanel.css";

dayjs.extend(relativeTime);
dayjs.locale("ru");

const { Text } = Typography;

// Хук для определения ширины Drawer
const useDrawerWidth = () => {
  const [width, setWidth] = useState(420);

  useEffect(() => {
    const updateWidth = () => {
      const screenWidth = window.innerWidth;
      if (screenWidth <= 480) {
        setWidth("100%");
      } else if (screenWidth <= 576) {
        setWidth(screenWidth - 20);
      } else if (screenWidth <= 768) {
        setWidth(380);
      } else {
        setWidth(420);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  return width;
};

export const HistoryPanel = ({ open, onClose }) => {
  const { history, deleteSession, clearHistory, loadSession, reset } =
    useSessionStore();
  const drawerWidth = useDrawerWidth();

  const handleView = (session) => {
    reset();
    // Устанавливаем результат напрямую для просмотра
    loadSession(session.id);
    onClose();
  };

  const handleDelete = (sessionId) => {
    deleteSession(sessionId);
    message.success("Запись удалена");
  };

  const handleClearAll = () => {
    clearHistory();
    message.success("История очищена");
  };

  return (
    <Drawer
      title={
        <div className="history-panel__header">
          <HistoryOutlined />
          <span>История квалификаций</span>
        </div>
      }
      placement="right"
      onClose={onClose}
      open={open}
      width={drawerWidth}
      className="history-panel"
      extra={
        history.length > 0 && (
          <Popconfirm
            title="Очистить историю?"
            description="Все записи будут удалены безвозвратно"
            onConfirm={handleClearAll}
            okText="Да"
            cancelText="Нет"
            okButtonProps={{ danger: true }}
          >
            <Button type="text" danger icon={<ClearOutlined />} size="small">
              Очистить
            </Button>
          </Popconfirm>
        )
      }
    >
      {history.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span className="history-panel__empty-text">
              История пуста.
              <br />
              Завершённые квалификации появятся здесь.
            </span>
          }
        />
      ) : (
        <List
          className="history-panel__list"
          itemLayout="vertical"
          dataSource={history}
          renderItem={(session) => (
            <List.Item
              key={session.id}
              className="history-panel__item"
              actions={[
                <Button
                  type="link"
                  icon={<EyeOutlined />}
                  onClick={() => handleView(session)}
                  size="small"
                >
                  Просмотр
                </Button>,
                <Popconfirm
                  title="Удалить запись?"
                  onConfirm={() => handleDelete(session.id)}
                  okText="Да"
                  cancelText="Нет"
                >
                  <Button
                    type="link"
                    danger
                    icon={<DeleteOutlined />}
                    size="small"
                  >
                    Удалить
                  </Button>
                </Popconfirm>,
              ]}
            >
              <div className="history-panel__item-content">
                <div className="history-panel__item-header">
                  <ArticleBadge
                    article={session.result.article}
                    part={session.result.part}
                    size="small"
                  />
                </div>

                <Text
                  className="history-panel__item-conclusion"
                  ellipsis={{ rows: 2 }}
                >
                  {session.result.conclusion}
                </Text>

                <div className="history-panel__item-meta">
                  <Space size="small">
                    <CalendarOutlined />
                    <Text type="secondary" className="history-panel__item-date">
                      {dayjs(session.date).fromNow()}
                    </Text>
                  </Space>
                  <Tag color="default" className="history-panel__item-steps">
                    {session.answers.length} шагов
                  </Tag>
                </div>

                {session.notes && (
                  <div className="history-panel__item-notes">
                    <Text type="secondary" italic ellipsis>
                      📝 {session.notes}
                    </Text>
                  </div>
                )}
              </div>
            </List.Item>
          )}
        />
      )}
    </Drawer>
  );
};
