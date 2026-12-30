const express = require("express");
const itemController = require("../controllers/itemController");

const router = express.Router();

router.post("/items", itemController.addItem);

module.exports = router;