CREATE TABLE products(id INTEGER PRIMARY KEY,name TEXT, roast TEXT,price INTEGER,active INTEGER DEFAULT 1);
INSERT INTO products(name,roast,price) VALUES ('晨光','淺焙',350),('暮色','深焙',400);
