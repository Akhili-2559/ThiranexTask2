const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcryptjs");

const app = express();

app.use(cors());
app.use(express.json());

/* MYSQL CONNECTION */

const db = mysql.createConnection({

  host:"localhost",
  user:"root",
  password:"Akky@5826",
  database:"taskmanager"

});

db.connect((err)=>{

  if(err){

    console.log(err);

  }else{

    console.log("MySQL Connected ✅");

  }

});

/* TEST */

app.get("/",(req,res)=>{

  res.send("Backend Running 🚀");

});

/* REGISTER */

app.post("/api/auth/register", async (req,res)=>{

  try{

    const { name,email,password } = req.body;

    const hashedPassword =
      await bcrypt.hash(password,10);

    const sql =
      "INSERT INTO users(name,email,password) VALUES(?,?,?)";

    db.query(

      sql,

      [name,email,hashedPassword],

      (err,result)=>{

        if(err){

          console.log(err);

          return res.status(500).json({
            message:"Registration Failed"
          });

        }

        res.json({
          message:"Registration Success"
        });

      }

    );

  }catch(error){

    console.log(error);

  }

});

/* LOGIN */

app.post("/api/auth/login",(req,res)=>{

  const { email,password } = req.body;

  const sql =
    "SELECT * FROM users WHERE email=?";

  db.query(sql,[email], async (err,result)=>{

    if(err){

      return res.status(500).json({
        message:"Server Error"
      });

    }

    if(result.length === 0){

      return res.status(401).json({
        message:"Invalid Email"
      });

    }

    const user = result[0];

    const match =
      await bcrypt.compare(
        password,
        user.password
      );

    if(!match){

      return res.status(401).json({
        message:"Invalid Password"
      });

    }

    res.json({

      message:"Login Success",

      user:{

        id:user.id,
        name:user.name,
        email:user.email

      }

    });

  });

});

/* GET TASKS */

app.get("/api/tasks",(req,res)=>{

  const sql =
    "SELECT * FROM tasks ORDER BY id DESC";

  db.query(sql,(err,result)=>{

    if(err){

      return res.status(500).json(err);

    }

    res.json(result);

  });

});

/* ADD TASK */

app.post("/api/tasks",(req,res)=>{

  const {
    title,
    description,
    status
  } = req.body;

  const sql =
    "INSERT INTO tasks(title,description,status) VALUES(?,?,?)";

  db.query(

    sql,

    [title,description,status],

    (err,result)=>{

      if(err){

        return res.status(500).json(err);

      }

      res.json({
        message:"Task Added"
      });

    }

  );

});

/* DELETE TASK */

app.delete("/api/tasks/:id",(req,res)=>{

  const sql =
    "DELETE FROM tasks WHERE id=?";

  db.query(

    sql,

    [req.params.id],

    (err,result)=>{

      if(err){

        return res.status(500).json(err);

      }

      res.json({
        message:"Task Deleted"
      });

    }

  );

});

/* SERVER */

app.listen(8000,()=>{

  console.log("Server running on port 8000 🚀");

});