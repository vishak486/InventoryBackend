require('dotenv').config();
const express=require('express');
const cors=require('cors');
const router = require("./routes/router");

const app = express();

app.use(cors());
app.use(express.json());
app.use(router);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.get("/", (req, res) => {
    res.send("<h1 class=\"color:red;\">Welcome to the Inventory Management API</h1>");
})




