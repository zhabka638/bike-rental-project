module.exports = (app) => {
  const bikes = require("../controllers/bike.controller.js");
  const router = require("express").Router();

  router.post("/", bikes.create);
  router.get("/", bikes.findAll);
  router.get("/:id/categoryname", bikes.getCategoryName);
  router.get("/:id/category", bikes.getCategory);

  app.use("/api/bikes", router);
};
