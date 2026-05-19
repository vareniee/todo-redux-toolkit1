# ToDo App с Redux Toolkit

## Установка и запуск

1. Установить зависимости:

```bash
npm install
```

2. Запустить проект:

```bash
npm run dev
```

3. Открыть ссылку из терминала, обычно:

```text
http://localhost:5173
```

## Структура проекта

```text
src/
├── components/
│   ├── Todos.jsx
│   ├── DisplayTodos.js
│   └── TodoItem.js
├── redux/
│   ├── reducer.js
│   └── store.js
├── css/
│   └── style.css
├── App.jsx
└── main.jsx
```

## Что делает приложение

- добавляет задачи;
- удаляет задачи;
- редактирует задачи;
- отмечает задачи выполненными;
- фильтрует задачи по статусу: Active, Completed, All.

## Основные файлы

### src/redux/reducer.js
Содержит `createSlice`, reducers и actions:

- `addTodos` — добавление задачи;
- `removeTodos` — удаление задачи;
- `updateTodos` — редактирование задачи;
- `completeTodos` — отметка задачи выполненной.

### src/redux/store.js
Создаёт Redux Store через `configureStore`.

### src/main.jsx
Подключает Redux Store ко всему приложению через `Provider`.

### src/components/Todos.jsx
Компонент для ввода и добавления новой задачи.

### src/components/DisplayTodos.js
Компонент для отображения и фильтрации задач.

### src/components/TodoItem.js
Компонент одной задачи: редактирование, удаление, выполнение.
