# Bike Rental — прокат велосипедов

Лабораторная работа №8: подготовка среды к реализации проекта.

## Описание проекта

Веб-приложение для проката велосипедов. Серверная часть — Node.js (Express + Sequelize), база данных — PostgreSQL. Вся среда (приложение и БД) разворачивается в Docker-контейнерах через `docker-compose`.

## Автор

Олейник Владислав, группа И-3-25

## Структура проекта

```
bike-rental-app/
├── app/
│   ├── config/
│   │   └── db.config.js        # конфигурация подключения к БД (из переменных окружения)
│   └── models/
│       ├── index.js            # инициализация Sequelize
│       └── bike.model.js       # модель данных "велосипед"
├── Dockerfile                  # образ Node.js-приложения
├── docker-compose.yml          # сервисы: postgresdb + app
├── .env                        # переменные окружения Docker Compose
├── .env.sample                 # пример переменных окружения для приложения
├── package.json
└── server.js                   # точка входа приложения
```

## Запуск

```bash
docker compose up -d --build
```

Проверка: открыть в браузере <http://localhost:6868> — должно вернуться

```json
{"message":"Welcome to bike-rental-app application."}
```

Остановка:

```bash
docker compose down
```
