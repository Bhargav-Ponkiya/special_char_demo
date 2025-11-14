const ProductModel = require("./../models/products.model");
const ProductVarientModel = require("./../models/productvarient.model");
const ProductVarientOptionModel = require("./../models/productsvarientoption.model");
const BrandModel = require("./../models/brand.model");
const CategoryModel = require("./../models/category.model");

// search by handle name, category and brand name,
// search by rating min and max,
// filter by min Price and Max Price (product variant price),
// filter product by product_variant_option value including and, or query

const getProduct = async (req, res) => {
  try {
    //  get query params
    const query = req.query;

    let productByHandle = {};

    if (query.handle) {
      productByHandle = await ProductModel.find({ handle: query.handle });
    }

    // // get query params
    // const query = req.query;

    // const filter = {};
    // if (query.handle) {
    //     filter.handle = query.handle;
    // }
    // if (query.brandName) {
    // filter.name = query.brandName;
    // }
    // if (query.categoryName) {
    // filter.name = query.categoryName;
    // }

    // if (quer.minPrice) {
    //     filter.price
    // }

    // const product = ProductModel.find({filter});
  } catch (err) {
    console.log(err);
  }
};

module.exports = { getProduct };
