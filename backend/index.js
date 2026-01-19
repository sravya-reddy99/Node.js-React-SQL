const express = require("express")
const cors = require("cors")
const mysql = require("mysql2")

const app = express()
app.use(express.json())
app.use(cors())

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "10oct1999S!",
    database: "crud"

})

app.get("/", (req,res) => {
    const sql = "SELECT * from student"
    db.query(sql, (err,data) => {
        if (err) {
            return res.json({error: err})
        }
        return res.json(data)
    })
})

app.get("/:id", (req,res) => {
    const sql = "SELECT * from student where id = ?"
    db.query(sql, [req.params.id], (err,data) => {
        if (err) {
            return res.json({error: err})
        }
        return res.json(data[0] || null)
    })
})

app.post("/create",(req,res) => {
    const sql = "INSERT into student(`name`,`email`) values(?)"
    const values = [req.body.name, req.body.email]
    db.query(sql,[values],(err,data) => {
        if (err) return res.json({error: err})
        return res.json(data)
    })
})

app.put("/update/:id",(req,res) => {
    const sql = "UPDATE student set name = ?, email = ? where id = ?"
    const values = [req.body.name, req.body.email, req.params.id]
    db.query(sql,values,(err,data) => {
        if (err) return res.json({error: err})
        return res.json(data)
    })
})

app.delete("/delete/:id", (req,res) => {
    const sql = "DELETE from student where id = ?"
    db.query(sql, [req.params.id], (err,data) => {
        if (err) {
            return res.json({error: err})
        }
        return res.json(data)
    })
})


app.listen(8081, () => {
    console.log("app started")
})