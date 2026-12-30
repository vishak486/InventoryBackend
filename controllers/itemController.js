const pool = require("../server/db");

exports.addItem = (req, res) => {
  const { name, quantity } = req.body || {};
  const trimmedName = typeof name === "string" ? name.trim() : "";

  if (!trimmedName) {
    return res.status(400).json({ message: "Item name is required" });
  }

  if (!Number.isInteger(quantity) || quantity <= 0 || quantity > 2147483647) {
    return res.status(400).json({ message: "Quantity must be a positive whole number" });
  }

  pool
    .query("insert into items (name, quantity) values ($1, $2) returning *", [trimmedName, quantity])
    .then((result) => {
      res.status(201).json({ message: "Item added successfully", item: result.rows[0] });
    })
    .catch((error) => {
      console.log(error.message);
      res.status(500).json({ message: "Could not save item" });
    });
};