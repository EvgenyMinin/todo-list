# Todo List

Fullstack-приложение для управления задачами. Монорепозиторий: [NestJS](https://nestjs.com/)-бэкенд и React-фронтенд.

## Возможности

- Регистрация и вход по JWT
- Создание, редактирование и удаление задач
- Статусы задач: `NEW`, `IN_PROGRESS`, `DONE`
- Фильтрация задач по статусу
- Изоляция данных: каждый пользователь видит только свои задачи
- Удаление аккаунта с каскадным удалением всех задач

## Структура

```
todo-list/
├── backend/     # REST API на NestJS + Prisma + PostgreSQL
└── frontend/    # SPA на React + TypeScript + Vite
```

## Требования

- Node.js 20+
- PostgreSQL 14+
- npm 10+

## Быстрый старт

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env       # заполни DATABASE_URL и JWT_SECRET
npm run db:migrate
npm run dev                # http://localhost:8080
```

Подробнее — в [backend/README.md](./backend/README.md).

### 2. Frontend

```bash
cd frontend
npm install
npm run dev                # http://localhost:5173
```

Подробнее — в [frontend/README.md](./frontend/README.md).

## Стек

| Backend        | Frontend     |
| -------------- | ------------ |
| NestJS 12      | React 18     |
| Prisma 7       | TypeScript   |
| PostgreSQL     | Vite         |
| JWT + Passport | React Router |
| bcrypt         | React Query  |

## API

Базовый URL: `http://localhost:8080`

| Метод  | Эндпоинт         | Описание             |
| ------ | ---------------- | -------------------- |
| POST   | `/auth/register` | Регистрация          |
| POST   | `/auth/login`    | Вход, возвращает JWT |
| DELETE | `/auth/me`       | Удалить свой аккаунт |
| GET    | `/todos`         | Список задач         |
| GET    | `/todos/:id`     | Одна задача          |
| POST   | `/todos`         | Создать задачу       |
| PATCH  | `/todos/:id`     | Обновить задачу      |
| DELETE | `/todos/:id`     | Удалить задачу       |

Полное описание с примерами — в [backend/README.md](./backend/README.md).

## Лицензия

UNLICENSED — приватный проект.
