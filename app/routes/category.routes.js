module.exports = (app) => {
  const categories = require("../controllers/category.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Category:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         name:
   *           type: string
   *           example: Горные
   *         description:
   *           type: string
   *           nullable: true
   *           example: Велосипеды для горных трасс
   */

  /**
   * @swagger
   * /api/categories:
   *   get:
   *     summary: Retrieve a list of categories
   *     responses:
   *       200:
   *         description: A list of categories
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Category'
   *   post:
   *     summary: Create a new category
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required: [name]
   *             properties:
   *               name:
   *                 type: string
   *                 example: Шоссейные
   *               description:
   *                 type: string
   *                 example: Велосипеды для шоссейных гонок
   *     responses:
   *       200:
   *         description: Category created
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Category'
   *   delete:
   *     summary: Delete all categories
   *     responses:
   *       200:
   *         description: All categories were deleted
   */

  /**
   * @swagger
   * /api/categories/{id}:
   *   get:
   *     summary: Get a category by id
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
   *         description: Category not found
   *   put:
   *     summary: Update a category by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               description:
   *                 type: string
   *     responses:
   *       200:
   *         description: Category was updated successfully
   *   delete:
   *     summary: Delete a category by id
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Category was deleted successfully
   */

  router.post("/", categories.create);
  router.get("/", categories.findAll);
  router.get("/:id", categories.findOne);
  router.put("/:id", categories.update);
  router.delete("/:id", categories.delete);
  router.delete("/", categories.deleteAll);

  app.use("/api/categories", router);
};
