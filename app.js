import e from "express";
import * as db from "./data/db.js"

const PORT = 3311;
const app = e();

app.use(e.json())

app.get("/products", (req,res) => {
    const products = db.getProducts()
    res.status(200).json(products);
})

app.post("/products", (req,res) => {
    const {name, price, amount} = req.body;
    if (!name || !price || !amount) {
        res.status(400).json({message:"Missing data"})
    }
    try {
        const saved = db.saveProduct(name, price, amount);
        const product = db.getProduct(saved.lastInsertRowid)
        res.status(201).json(product)
    }
    catch(error) {
        res.status(404).json(error.message);
    }
})

app.put("/products/:id", (req,res) => {
    const id = +req.params.id;
    const valid = db.getProduct(id)
    const {name, price, amount} = req.body;
    if (!valid) {
        res.status(404).json({message:"Wrong id"})
    }
    if (!name || !price || !amount) {
        res.status(400).json({message:"Missing data"})
    }
    try {
        db.updateProduct(id,name,price,amount)
        const product = db.getProduct(id)
        res.status(200).json(product)
    }
    catch(error) {
        res.status(404).json(error.message)
    }
})

app.listen(PORT, () => {
    console.log("Server runs on " +PORT);
})