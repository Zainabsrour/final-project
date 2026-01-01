const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./connection"); //connection 3ala l database

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/images", express.static(path.join(__dirname, "images"))); //path the images y3rfn l server


const addData = require("./routes/add");
const viewRoutes = require("./routes/view"); // استورد routes
const allData =  require("./routes/all");


// 3m ntst l server
app.get("/", (req, res) => {
  res.send("Server is running!");
});


//login secure
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  const query = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(query, [email, password], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(401).json({ message: "Email or password incorrect" });
    }

    const user = result[0];
    //kel luser by2dro yfoto
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  });
});








//hun 3m e3ml get ll cars + filteration
app.get("/cars", (req, res) => {
  const { brand, maxPrice } = req.query;// filter 3ala men??
  let query = "SELECT * FROM cars WHERE 1=1";
  const params = [];
  if (brand) {
    query += " AND brand = ?"; //filter brand
    params.push(brand);//mtr7 ?  (SELECT * FROM cars WHERE1=1 AND brand='Audi')
  }
  if (maxPrice) {
    query += " AND rentPerDay <= ?";
    params.push(maxPrice);
  }

  db.query(query, params, (err, results) => {
    if (err) {
      console.error("error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});



app.use("/api" , addData);
app.use("/", viewRoutes); // استخدمهم كـ middleware
app.use("/" , allData);


// port l backend
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server Run !! ${PORT}`));




