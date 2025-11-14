const express = require("require");
const app = express();
const cors = require("cors");

//import routes
const productRoutes = require("./routes/products.route");

app.use(cors());
app.use(express.json());

//routes
app.use("/api/product/search", productRoutes);

// 404 not found

//global error handler
app.use((err, req, res, next) => {
  console.log(err);
});

module.exports = app;
