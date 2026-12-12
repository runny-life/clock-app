# Clock app

Решение задачи [Frontend Mentor — Clock app](https://www.frontendmentor.io).

Приложение определяет локацию по IP, показывает время в её часовом поясе, приветствие, иконку и фон в зависимости от времени суток, случайную цитату и раскрывающуюся панель с дополнительной информацией.

## Стек

React 19, Vite, SCSS Modules, ESLint, Prettier, Husky + lint-staged.

## Запуск

```bash
npm install
cp .env.example .env.local   # впиши свои ключи
npm run dev
```

Ключи:

- `VITE_IPBASE_API_KEY` — [ipbase](https://ipbase.com)
- `VITE_API_NINJAS_KEY` — [API Ninjas](https://api-ninjas.com)

Переменные с префиксом `VITE_` попадают в браузерный бандл, поэтому в настройках провайдеров ограничь ключи по домену.

## Скрипты

| Команда                | Что делает        |
| ---------------------- | ----------------- |
| `npm run dev`          | dev-сервер        |
| `npm run build`        | сборка            |
| `npm run lint`         | проверка ESLint   |
| `npm run format:check` | проверка Prettier |
