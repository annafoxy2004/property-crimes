// Тема приложения - юридическая тематика с современным дизайном
export const theme = {
  token: {
    // Основные цвета - глубокий синий с золотым акцентом
    colorPrimary: "#1a365d",
    colorInfo: "#2b6cb0",
    colorSuccess: "#276749",
    colorWarning: "#c05621",
    colorError: "#c53030",

    // Типография
    fontFamily: "'Literata', 'Source Serif 4', Georgia, serif",
    fontSize: 15,

    // Скругления
    borderRadius: 8,

    // Тени
    boxShadow: "0 4px 14px rgba(26, 54, 93, 0.12)",
  },
  components: {
    Card: {
      borderRadiusLG: 16,
    },
    Button: {
      borderRadius: 8,
      fontWeight: 600,
    },
    Radio: {
      buttonBg: "transparent",
      buttonCheckedBg: "#1a365d",
      buttonSolidCheckedColor: "#fff",
    },
  },
};

// Цвета для статусов квалификации
export const articleColors = {
  205: "#3182ce", // Кража - синий
  "205-1": "#805ad5", // Скотокрадство - фиолетовый
  206: "#dd6b20", // Грабёж - оранжевый
  207: "#c53030", // Разбой - красный
  208: "#d69e2e", // Вымогательство - золотой
  209: "#38a169", // Мошенничество - зелёный
  "209-1": "#319795", // Компьютерное мошенничество - бирюзовый
  210: "#667eea", // Присвоение/растрата - индиго
  211: "#9f7aea", // Угон - пурпурный
  212: "#48bb78", // Самовольное занятие земли - изумрудный
  216: "#718096", // Имущественный ущерб - серый
  none: "#a0aec0", // Нет состава - светло-серый
};

// Градиенты для фона
export const gradients = {
  primary: "linear-gradient(135deg, #1a365d 0%, #2d3748 100%)",
  accent: "linear-gradient(135deg, #b7791f 0%, #d69e2e 100%)",
  light: "linear-gradient(180deg, #f7fafc 0%, #edf2f7 100%)",
  card: "linear-gradient(145deg, #ffffff 0%, #f7fafc 100%)",
};
