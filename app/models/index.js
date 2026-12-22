const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.categories = require("./category.model.js")(sequelize, Sequelize);
db.bikes = require("./bike.model.js")(sequelize, Sequelize);
db.clients = require("./client.model.js")(sequelize, Sequelize);
db.tariffs = require("./tariff.model.js")(sequelize, Sequelize);
db.rentals = require("./rental.model.js")(sequelize, Sequelize);

db.categories.hasMany(db.bikes, {
  foreignKey: { name: "categoryId", allowNull: false },
  onDelete: "RESTRICT"
});
db.bikes.belongsTo(db.categories, {
  foreignKey: { name: "categoryId", allowNull: false },
  onDelete: "RESTRICT"
});

db.categories.hasMany(db.tariffs, {
  foreignKey: { name: "categoryId", allowNull: false },
  onDelete: "RESTRICT"
});
db.tariffs.belongsTo(db.categories, {
  foreignKey: { name: "categoryId", allowNull: false },
  onDelete: "RESTRICT"
});

db.bikes.hasMany(db.rentals, {
  foreignKey: { name: "bikeId", allowNull: false },
  onDelete: "RESTRICT"
});
db.rentals.belongsTo(db.bikes, {
  foreignKey: { name: "bikeId", allowNull: false },
  onDelete: "RESTRICT"
});

db.clients.hasMany(db.rentals, {
  foreignKey: { name: "clientId", allowNull: false },
  onDelete: "RESTRICT"
});
db.rentals.belongsTo(db.clients, {
  foreignKey: { name: "clientId", allowNull: false },
  onDelete: "RESTRICT"
});

db.tariffs.hasMany(db.rentals, {
  foreignKey: { name: "tariffId", allowNull: false },
  onDelete: "RESTRICT"
});
db.rentals.belongsTo(db.tariffs, {
  foreignKey: { name: "tariffId", allowNull: false },
  onDelete: "RESTRICT"
});

module.exports = db;
