import Product from "../models/product.js";

// Lấy danh sách sản phẩm với phân trang, tìm kiếm, lọc
export const getProducts = async (req, res) => {
  try {
    const { _page = 1, _limit = 10, name, minPrice, maxPrice } = req.query;
    const query = {};
    if (name) query.name = { $regex: name, $options: "i" };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    const skip = (Number(_page) - 1) * Number(_limit);
    const products = await Product.find(query).skip(skip).limit(Number(_limit)).sort({ createdAt: -1 });
    const total = await Product.countDocuments(query);
    res.json({ data: products, pagination: { _page: Number(_page), _limit: Number(_limit), total } });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Not found" });
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const addProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: "Not found" });
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};