module.exports = (sequelize, Sequelize) => {
  const Client = sequelize.define("client", {
    docNo: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    fullName: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    phone: {
      type: Sequelize.STRING(40),
      allowNull: false
    }
  });

  return Client;
};
