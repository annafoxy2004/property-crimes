import { create } from "zustand";
import { persist } from "zustand/middleware";
import { treeBlocks, decisionTree } from "../../decision-tree";

// Генерация уникального ID
const generateId = () =>
  `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const useSessionStore = create(
  persist(
    (set, get) => ({
      // Текущая сессия
      currentNode: decisionTree,
      answers: [],
      path: [decisionTree.id],
      selectedOptions: [],
      result: null,
      isComplete: false,

      // История сессий
      history: [],

      // Навигация по дереву
      selectOption: (option, nodeId) => {
        const state = get();
        const answer = {
          nodeId,
          question: state.currentNode.question,
          answer: option.label,
          value: option.value,
          timestamp: new Date().toISOString(),
        };

        // Если есть результат - завершаем
        if (option.result) {
          set({
            answers: [...state.answers, answer],
            result: option.result,
            isComplete: true,
          });
          return;
        }

        // Если next - строка, это ссылка на блок
        let nextNode = option.next;
        if (typeof option.next === "string") {
          nextNode = treeBlocks[option.next];
        }

        if (nextNode) {
          set({
            currentNode: nextNode,
            answers: [...state.answers, answer],
            path: [...state.path, nextNode.id],
          });
        }
      },

      // Множественный выбор для квалифицирующих признаков
      setSelectedOptions: (options) => {
        set({ selectedOptions: options });
      },

      // Завершение с множественным выбором
      completeWithQualifiers: (calculateResult) => {
        const state = get();
        const selected = state.selectedOptions;
        const result = calculateResult(selected);

        const answer = {
          nodeId: state.currentNode.id,
          question: state.currentNode.question,
          answer: selected.join(", "),
          value: selected,
          timestamp: new Date().toISOString(),
        };

        set({
          answers: [...state.answers, answer],
          result,
          isComplete: true,
        });
      },

      // Возврат на шаг назад
      goBack: () => {
        const state = get();
        if (state.answers.length === 0) return;

        const newAnswers = state.answers.slice(0, -1);
        const newPath = state.path.slice(0, -1);

        // Находим предыдущий узел
        let prevNode = decisionTree;
        for (let i = 0; i < newAnswers.length; i++) {
          const answer = newAnswers[i];
          const option = prevNode.options.find((o) => o.value === answer.value);
          if (option?.next) {
            prevNode =
              typeof option.next === "string"
                ? treeBlocks[option.next]
                : option.next;
          }
        }

        set({
          currentNode: prevNode,
          answers: newAnswers,
          path: newPath,
          result: null,
          isComplete: false,
          selectedOptions: [],
        });
      },

      // Сохранение сессии в историю
      saveSession: (notes = "") => {
        const state = get();
        if (!state.result) return;

        const session = {
          id: generateId(),
          date: new Date().toISOString(),
          answers: state.answers,
          result: state.result,
          notes,
          path: state.path,
        };

        set({
          history: [session, ...state.history].slice(0, 50),
        });

        return session;
      },

      // Загрузка сессии из истории
      loadSession: (sessionId) => {
        const state = get();
        const session = state.history.find((s) => s.id === sessionId);
        if (!session) return;

        set({
          answers: session.answers,
          result: session.result,
          path: session.path,
          isComplete: true,
        });
      },

      // Удаление сессии
      deleteSession: (sessionId) => {
        set((state) => ({
          history: state.history.filter((s) => s.id !== sessionId),
        }));
      },

      // Очистка истории
      clearHistory: () => {
        set({ history: [] });
      },

      // Сброс текущей сессии
      reset: () => {
        set({
          currentNode: decisionTree,
          answers: [],
          path: [decisionTree.id],
          selectedOptions: [],
          result: null,
          isComplete: false,
        });
      },
    }),
    {
      name: "property-crimes-storage",
      partialize: (state) => ({ history: state.history }),
    }
  )
);
