import Database from "better-sqlite3";

const db = new Database("./data/database.sqlite");

db.prepare(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name STRING,
    price INTEGER,
    amount INTEGER
    )`).run()

export const getProducts = () => db.prepare(`SELECT * FROM products`).all()

export const getProduct = (id) => db.prepare(`SELECT * FROM products WHERE id = ?`).get(id)

export const saveProduct = (name, price, amount) => db.prepare(`INSERT INTO products (name, price, amount) VALUES (?, ?, ?)`).run(name,price,amount)

export const updateProduct = (id, name, price, amount) => db.prepare(`UPDATE products SET name = ?, price = ?, amount = ? WHERE id = ?`).run(name,price,amount,id)

const products = getProducts();

if (products.length == 0) {
    saveProduct("Tej",500,15),
    saveProduct("Vaj",350,50),
    saveProduct("Kolbász",3500,8),
    saveProduct("Sonka",1500,20),
    saveProduct("Kabát",35000,5)
}