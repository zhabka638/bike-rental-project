module.exports = (sequelize, Sequelize) => {
  const Rental = sequelize.define("rental", {
    issueTime: {
      type: Sequelize.DATE,
      allowNull: false
    },
    returnTime: {
      type: Sequelize.DATE,
      allowNull: true
    }
  });

  return Rental;
};
