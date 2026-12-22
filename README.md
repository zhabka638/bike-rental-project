# Bike-Rental-Project (БД «Прокат велосипедов»)

Информационная система для автоматизации работы пункта проката велосипедов: ведение каталога категорий и велосипедов, учёт клиентов, тарифов и аренд. Бэкенд реализован на Node.js и Express с использованием ORM Sequelize и СУБД PostgreSQL в Docker.

## Содержание

- [Описание проекта](#описание-проекта)
- [Структура проекта](#структура-проекта)
- [Инструкции по установке](#инструкции-по-установке)
- [Использование](#использование)
- [Документация](#документация)
- [Вклад](#вклад)
- [Лицензия](#лицензия)
- [Контактная информация](#контактная-информация)
- [Благодарности](#благодарности)

## Описание проекта

Предметная область — прокат велосипедов. База данных состоит из пяти таблиц:

| Таблица | Назначение |
|---|---|
| `categories` | Категории (типы) велосипедов |
| `bikes` | Велосипеды (инвентарный номер, модель, категория) |
| `clients` | Клиенты (номер документа, ФИО, телефон) |
| `tariffs` | Тарифы (категория, дата начала действия, цена за час) |
| `rentals` | Аренды (велосипед, клиент, тариф, время выдачи и возврата) |

Связи между таблицами описаны в ORM Sequelize (модуль `app/models/references.model.js`), имена полей генерируются в формате `snake_case` (`define: { underscored: true }`).

## Структура проекта

```
bike-rental-app/
├── app/
│   ├── config/
│   │   └── db.config.js             # подключение к БД из переменных окружения
│   ├── controllers/
│   │   ├── category.controller.js   # CRUD для категорий
│   │   └── bike.controller.js       # велосипеды и нестандартные SQL-запросы
│   ├── models/
│   │   ├── category.model.js
│   │   ├── bike.model.js
│   │   ├── client.model.js
│   │   ├── tariff.model.js
│   │   ├── rental.model.js
│   │   ├── references.model.js      # связи сущностей
│   │   └── index.js                 # инициализация Sequelize
│   └── routes/
│       ├── category.routes.js       # /api/categories + Swagger-аннотации
│       └── bike.routes.js           # /api/bikes + Swagger-аннотации
├── Dockerfile                       # образ Node.js-приложения
├── docker-compose.yml               # сервисы postgresdb и app
├── .env                             # переменные окружения Docker Compose
├── .env.sample                      # пример переменных окружения приложения
├── package.json
└── server.js                        # точка входа, Swagger UI
```

## Инструкции по установке

1. Клонируйте репозиторий:

   ```bash
   git clone https://github.com/zhabka638/bike-rental-project.git
   cd bike-rental-project
   ```

2. Проверьте переменные окружения в `.env` (при необходимости скопируйте `.env.sample` в `.env` и укажите свои значения).

3. Запустите PostgreSQL и приложение в Docker Compose:

   ```bash
   docker compose up -d --build
   ```

   Если приложение стартовало раньше базы данных и вывело `Failed to sync db: connect ECONNREFUSED`, перезапустите его:

   ```bash
   docker restart bike-rental-app
   ```

## Использование

Приложение доступно по адресу <http://localhost:6868> (PostgreSQL проброшен на порт 5433).

Примеры запросов:

```bash
# Создать категорию
curl -X POST http://localhost:6868/api/categories/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Горные","description":"Велосипеды для горных трасс"}'

# Создать велосипед
curl -X POST http://localhost:6868/api/bikes/ \
  -H "Content-Type: application/json" \
  -d '{"inventoryNo":"INV-001","model":"Trek Marlin 5","categoryId":1}'

# Список велосипедов
curl http://localhost:6868/api/bikes/

# Название категории для велосипеда (raw SQL-запрос)
curl http://localhost:6868/api/bikes/1/categoryname

# Полная запись категории для велосипеда (маппинг на модель)
curl http://localhost:6868/api/bikes/1/category
```

## Документация

- Интерактивная спецификация OpenAPI 3.0 (Swagger UI): <http://localhost:6868/api-docs/>
- Основные эндпоинты:
  - `/api/categories`, `/api/categories/:id` — CRUD категорий;
  - `/api/bikes`, `/api/bikes/:id/categoryname`, `/api/bikes/:id/category` — велосипеды и нестандартные запросы.

## Вклад

Предложения и исправления приветствуются:

1. Сделайте форк репозитория.
2. Создайте ветку для своей функции: `git checkout -b feature/название`.
3. Внесите изменения и закоммитьте их: `git commit -m "Описание изменений"`.
4. Отправьте ветку: `git push origin feature/название`.
5. Откройте Pull Request.

## Лицензия

Проект распространяется под лицензией ISC. Подробнее — в файле `package.json` (`"license": "ISC"`).

## Контактная информация

**Олейник Владислав**, группа И-3-25  
GitHub: [zhabka638](https://github.com/zhabka638)  
Email: olejnikvlad65@gmail.com

## Благодарности

- Преподавателю дисциплины «Базы данных» — за методические указания к лабораторным работам.
- Сообществу [Express](https://expressjs.com/), [Sequelize](https://sequelize.org/) и [PostgreSQL](https://www.postgresql.org/) — за документацию и открытый код.
