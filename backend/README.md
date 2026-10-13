# Todo API

REST API для управления задачами с аутентификацией через JWT.

## Стек

- **NestJS 12** — фреймворк
- **Prisma 7** — ORM
- **PostgreSQL** — база данных
- **JWT + Passport** — аутентификация
- **bcrypt** — хеширование паролей
- **class-validator** — валидация DTO

## Требования

- Node.js 20+
- PostgreSQL 14+
- npm 10+

## Быстрый старт

### 1. Клонировать и установить зависимости

```bash
git clone https://github.com/EvgenyMinin/todo-list
cd backend
npm install
```

При установке автоматически генерируется Prisma-клиент (через `postinstall`).

### 2. Настроить переменные окружения

```bash
cp .env.example .env
```

Открой `.env` и заполни:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/todo_db"
JWT_SECRET="generate-with-the-command-below"
PORT=8080
```

`JWT_SECRET` можно сгенерировать командой:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Создать базу данных

```bash
createdb -U app_user todo_db
```

Или через pgAdmin / psql — как удобно. Пользователь `app_user` должен иметь право `CREATEDB` — это нужно Prisma для создания shadow-базы при миграциях.

### 4. Применить миграции

```bash
npm run db:migrate
```

### 5. Запустить сервер

```bash
npm run dev
```

API будет доступно на `http://localhost:8080`.

## Скрипты

| Команда                   | Описание                                    |
| ------------------------- | ------------------------------------------- |
| `npm run dev`             | Запуск в watch-режиме                       |
| `npm run start`           | Обычный запуск                              |
| `npm run start:prod`      | Продакшн-режим                              |
| `npm run build`           | Сборка в `dist/`                            |
| `npm run db:migrate`      | Создать и применить миграцию                |
| `npm run db:deploy`       | Применить миграции (продакшн, CI)           |
| `npm run db:reset`        | Сбросить БД и применить все миграции заново |
| `npm run db:status`       | Статус миграций                             |
| `npm run prisma:studio`   | Открыть Prisma Studio (веб-UI для БД)       |
| `npm run prisma:generate` | Перегенерировать Prisma-клиент              |
| `npm run test`            | Запустить тесты                             |
| `npm run test:e2e`        | E2E-тесты                                   |
| `npm run lint`            | Линтер                                      |

## API

Базовый URL: `http://localhost:8080`

### Аутентификация

| Метод  | Эндпоинт         | Описание             | Защита       |
| ------ | ---------------- | -------------------- | ------------ |
| POST   | `/auth/register` | Регистрация          | —            |
| POST   | `/auth/login`    | Вход, возвращает JWT | —            |
| DELETE | `/auth/me`       | Удалить свой аккаунт | JWT + пароль |

### Задачи

Все эндпоинты требуют заголовок `Authorization: Bearer <token>`.

| Метод  | Эндпоинт     | Описание                                               |
| ------ | ------------ | ------------------------------------------------------ |
| GET    | `/todos`     | Список задач (фильтр `?status=NEW\|IN_PROGRESS\|DONE`) |
| GET    | `/todos/:id` | Одна задача                                            |
| POST   | `/todos`     | Создать задачу                                         |
| PATCH  | `/todos/:id` | Обновить задачу                                        |
| DELETE | `/todos/:id` | Удалить задачу                                         |

### Примеры запросов

**Регистрация:**

```bash
curl -X POST http://localhost:8080/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"secret123"}'
```

**Логин — получаем JWT-токен:**

```bash
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"secret123"}'
```

**Создать задачу** (подставь токен из ответа на логин):

```bash
curl -X POST http://localhost:8080/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"title":"Первая задача","description":"Проверить API"}'
```

**Получить список задач:**

```bash
curl http://localhost:8080/todos \
  -H "Authorization: Bearer <TOKEN>"
```

**Обновить статус задачи:**

```bash
curl -X PATCH http://localhost:8080/todos/<ID> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"status":"DONE"}'
```

**Удалить задачу:**

```bash
curl -X DELETE http://localhost:8080/todos/<ID> \
  -H "Authorization: Bearer <TOKEN>"
```

**Удалить аккаунт** (требует подтверждения паролем):

```bash
curl -X DELETE http://localhost:8080/auth/me \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"password":"secret123"}'
```

## Структура проекта

```
backend/
├── src/
│   ├── auth/                    # Аутентификация
│   │   ├── dto/
│   │   │   ├── register.dto.ts
│   │   │   ├── login.dto.ts
│   │   │   └── delete-account.dto.ts
│   │   ├── types/
│   │   │   └── authenticated-request.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.module.ts
│   │   ├── jwt.strategy.ts
│   │   └── jwt-auth.guard.ts
│   ├── todos/                   # CRUD задач
│   │   ├── dto/
│   │   │   ├── create-task.dto.ts
│   │   │   ├── update-task.dto.ts
│   │   │   └── find-tasks-query.dto.ts
│   │   ├── todos.controller.ts
│   │   ├── todos.service.ts
│   │   └── todos.module.ts
│   ├── prisma/                  # PrismaService + PrismaModule
│   │   ├── prisma.service.ts
│   │   └── prisma.module.ts
│   ├── generated/               # Сгенерированный Prisma-клиент
│   ├── app.module.ts
│   └── main.ts
├── prisma/
│   ├── schema/                  # Многофайловая схема Prisma
│   │   ├── schema.prisma
│   │   ├── user.prisma
│   │   └── task.prisma
│   └── migrations/              # SQL-миграции
├── test/
├── prisma7.config.ts            # Конфиг Prisma CLI
├── .env.example
├── .gitignore
└── package.json
```

## Модель данных

**User:**

| Поле      | Тип      | Описание       |
| --------- | -------- | -------------- |
| id        | UUID     | Первичный ключ |
| email     | String   | Уникальный     |
| password  | String   | Хеш bcrypt     |
| name      | String?  | Опционально    |
| createdAt | DateTime | Автоматически  |
| updatedAt | DateTime | Автоматически  |

**Task:**

| Поле        | Тип        | Описание                 |
| ----------- | ---------- | ------------------------ |
| id          | UUID       | Первичный ключ           |
| title       | String     | Обязательное             |
| description | String?    | Опционально              |
| status      | TaskStatus | NEW / IN_PROGRESS / DONE |
| userId      | UUID       | Внешний ключ на User     |
| createdAt   | DateTime   | Автоматически            |
| updatedAt   | DateTime   | Автоматически            |

При удалении пользователя все его задачи удаляются каскадом (`onDelete: Cascade`).

## Безопасность

- **Пароли** хранятся только в виде bcrypt-хешей (10 раундов соли), в открытом виде — нигде.
- **JWT-токен** живёт 1 час, подписывается `JWT_SECRET`. Payload содержит `sub` (id пользователя) и `email`.
- **Изоляция данных:** каждый пользователь видит только свои задачи. Фильтр по `userId` на уровне SQL-запроса — чужие задачи возвращают 404.
- **UUID вместо Int** для ID — усложняет перебор и enumeration атак.
- **Удаление аккаунта** требует подтверждения паролем — защита от XSS и случайных нажатий.
- **Валидация DTO** через `class-validator` — все входящие данные проверяются до попадания в БД.

## Лицензия

UNLICENSED — приватный проект.
