module.exports = (sequelize, Sequelize) => {
  const Tariff = sequelize.define("tariff", {
    startDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    hourPrice: {
      type: Sequelize.DECIMAL(8, 2),
      allowNull: false,
      validate: {
        min: 0.01
      }
    }
  }, {
    indexes: [
      {
        unique: true,
        fields: ["category_id", "start_date"]
      }
    ]
  });

  return Tariff;
};
