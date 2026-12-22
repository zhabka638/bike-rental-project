const db = require("../models");
const Category = db.categories;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({ message: "Name can not be empty!" });
    return;
  }

  const category = {
    name: req.body.name,
    description: req.body.description ?? null
  };

  Category.create(category)
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error creating Category." }));
};

exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  Category.findAll({ where: condition })
    .then((data) => res.send(data))
    .catch((err) => res.status(500).send({ message: err.message || "Error retrieving categories." }));
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Category.findByPk(id)
    .then((data) => data ? res.send(data) : res.status(404).send({ message: `Cannot find Category with id=${id}.` }))
    .catch(() => res.status(500).send({ message: `Error retrieving Category with id=${id}.` }));
};

exports.update = (req, res) => {
  const id = req.params.id;

  Category.update(req.body, { where: { id } })
    .then((num) => num == 1 ? res.send({ message: "Category was updated successfully." }) : res.send({ message: `Cannot update Category with id=${id}.` }))
    .catch(() => res.status(500).send({ message: `Error updating Category with id=${id}.` }));
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Category.destroy({ where: { id } })
    .then((num) => num == 1 ? res.send({ message: "Category was deleted successfully!" }) : res.send({ message: `Cannot delete Category with id=${id}.` }))
    .catch(() => res.status(500).send({ message: `Could not delete Category with id=${id}.` }));
};

exports.deleteAll = (req, res) => {
  Category.destroy({ where: {}, truncate: false })
    .then((nums) => res.send({ message: `${nums} Categories were deleted successfully!` }))
    .catch((err) => res.status(500).send({ message: err.message || "Error removing all categories." }));
};
