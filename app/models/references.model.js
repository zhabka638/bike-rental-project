module.exports = (db) => {
  // Категория -> Велосипед (1:N)
  db.categories.hasMany(db.bikes, {
    foreignKey: { name: "categoryId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.bikes.belongsTo(db.categories, {
    foreignKey: { name: "categoryId", allowNull: false },
    onDelete: "RESTRICT"
  });

  // Категория -> Тариф (1:N)
  db.categories.hasMany(db.tariffs, {
    foreignKey: { name: "categoryId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.tariffs.belongsTo(db.categories, {
    foreignKey: { name: "categoryId", allowNull: false },
    onDelete: "RESTRICT"
  });

  // Велосипед -> Аренда (1:N)
  db.bikes.hasMany(db.rentals, {
    foreignKey: { name: "bikeId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.rentals.belongsTo(db.bikes, {
    foreignKey: { name: "bikeId", allowNull: false },
    onDelete: "RESTRICT"
  });

  // Клиент -> Аренда (1:N)
  db.clients.hasMany(db.rentals, {
    foreignKey: { name: "clientId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.rentals.belongsTo(db.clients, {
    foreignKey: { name: "clientId", allowNull: false },
    onDelete: "RESTRICT"
  });

  // Тариф -> Аренда (1:N)
  db.tariffs.hasMany(db.rentals, {
    foreignKey: { name: "tariffId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.rentals.belongsTo(db.tariffs, {
    foreignKey: { name: "tariffId", allowNull: false },
    onDelete: "RESTRICT"
  });
};
