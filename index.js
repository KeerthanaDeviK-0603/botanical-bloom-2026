const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "keerthi&06",
  database: "botanical_bloom"
});

db.connect((err) => {
  if (err) {
    console.log("Database Error:", err);
  } else {
    console.log("MySQL Connected");
  }
});

app.post("/api/rsvp", (req, res) => {
  const { firstName, lastName, email, phone, visitors, visitDay } = req.body;

  const sql = `
  INSERT INTO rsvps(firstName,lastName,email,phone,visitors,visitDay)
  VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql,
   [firstName,lastName,email,phone,visitors,visitDay],
   (err,result)=>{
    if(err){
      res.status(500).json({message:"Insert Failed"});
    }else{
      res.json({message:"RSVP Submitted"});
    }
   });
});

app.listen(5000, ()=>{
  console.log("Server running on port 5000");
});