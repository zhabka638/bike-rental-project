module.exports = (app) => {
  const bikes = require("../controllers/bike.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Bike:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         inventoryNo:
   *           type: string
   *           example: INV-001
   *         model:
   *           type: string
   *           example: Trek Marlin 5
   *         categoryId:
   *           type: integer
   *           example: 1
   */

  /**
   * @swagger
   * /api/bikes:
   *   get:
   *     summary: Retrieve a list of bikes
   *     responses:
   *       200:
   *         description: A list of bikes
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Bike'
   *   post:
   *     summary: Create a new bike
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required: [inventoryNo, model, categoryId]
   *             properties:
   *               inventoryNo:
   *                 type: string
   *                 example: INV-002
   *               model:
   *                 type: string
   *                 example: Author Tracker 2
   *               categoryId:
   *                 type: integer
   *                 example: 1
   *     responses:
   *       200:
   *         description: Bike created
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Bike'
   *
   * /api/bikes/{id}/categoryname:
   *   get:
   *     summary: Get category name for a bike
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Category name
   *       404:
   *         description: Bike not found
   *
   * /api/bikes/{id}/category:
   *   get:
   *     summary: Get full category entity for a bike
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Category object
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Category'
   *       404:
   *         description: Bike not found
   */

  router.post("/", bikes.create);
  router.get("/", bikes.findAll);
  router.get("/:id/categoryname", bikes.getCategoryName);
  router.get("/:id/category", bikes.getCategory);

  app.use("/api/bikes", router);
};
