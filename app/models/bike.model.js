module.exports = (sequelize, Sequelize) => {
  const Bike = sequelize.define("bike", {
    inventoryNo: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    model: {
      type: Sequelize.STRING(50),
      allowNull: false
    }
  });

  return Bike;
};
