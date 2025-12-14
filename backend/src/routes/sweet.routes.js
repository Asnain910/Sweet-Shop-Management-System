
const router = require("express").Router();
const Sweet = require("../models/Sweet");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

router.get("/", auth, async (req, res) => {
  res.json(await Sweet.find());
});

router.get("/search", auth, async (req, res) => {
  const { name, category, minPrice, maxPrice } = req.query;
  const q = {};
  if (name) q.name = new RegExp(name, "i");
  if (category) q.category = category;
  if (minPrice || maxPrice) q.price = { $gte: minPrice || 0, $lte: maxPrice || 99999 };
  res.json(await Sweet.find(q));
});

router.post("/", auth, admin, async (req, res) => {
  res.json(await Sweet.create(req.body));
});

router.put("/:id", auth, admin, async (req, res) => {
  res.json(await Sweet.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

router.delete("/:id", auth, admin, async (req, res) => {
  await Sweet.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

router.post("/:id/purchase", auth, async (req, res) => {
  const sweet = await Sweet.findById(req.params.id);
  if (!sweet || sweet.quantity <= 0)
    return res.status(400).json({ message: "Out of stock" });
  sweet.quantity--;
  await sweet.save();
  res.json(sweet);
});

router.post("/:id/restock", auth, admin, async (req, res) => {
  const sweet = await Sweet.findById(req.params.id);
  sweet.quantity += req.body.amount;
  await sweet.save();
  res.json(sweet);
});

module.exports = router;
