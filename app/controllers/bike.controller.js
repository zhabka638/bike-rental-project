const db = require("../models");
const Bike = db.bikes;
const Category = db.categories;
const { QueryTypes } = db.Sequelize;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.inventoryNo || !req.body.model || !req.body.categoryId) {
    res.status(400).send({ message: "inventoryNo, model and categoryId can not be empty!" });
    return;
  }

  const bike = {
    inventoryNo: req.body.inventoryNo,
    model: req.body.model,
    categoryId: req.body.categoryId
  };

  Bike.create(bike)
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error creating Bike." }));
};

exports.findAll = (req, res) => {
  const model = req.query.model;
  const condition = model ? { model: { [Op.iLike]: `%${model}%` } } : null;

  Bike.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error retrieving bikes." }));
};

exports.getCategoryName = (req, res) => {
  const id = Number(req.params.id);

  db.sequelize
    .query(
      "SELECT c.name FROM categories c LEFT JOIN bikes b ON c.id = b.category_id WHERE b.id = :id",
      {
        replacements: { id },
        type: QueryTypes.SELECT
      }
    )
    .then((result) => {
      if (!result.length) {
        res.status(404).send({ message: `Bike with id=${id} not found.` });
        return;
      }
      res.send({ name: result[0].name || "NO_NAME_ERROR" });
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting category name."
      });
    });
};

exports.getCategory = (req, res) => {
  const id = Number(req.params.id);

  db.sequelize
    .query(
      "SELECT c.* FROM categories c LEFT JOIN bikes b ON c.id = b.category_id WHERE b.id = :id",
      {
        model: Category,
        mapToModel: true,
        replacements: { id },
        type: QueryTypes.SELECT
      }
    )
    .then((result) => {
      if (!result.length) {
        res.status(404).send({ message: `Bike with id=${id} not found.` });
        return;
      }
      res.send(result[0]);
    })
    .catch((err) => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting category."
      });
    });
};
