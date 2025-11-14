const express = require("express");
const router = express.Router();

//import controller
const { getProduct } = require("./../controllers/product.controller");

//routes
router.get("/", getProduct);

module.exports = router;
