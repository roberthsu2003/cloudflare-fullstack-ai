CREATE TABLE items(id INTEGER PRIMARY KEY,value TEXT UNIQUE,n INTEGER DEFAULT 0);
INSERT INTO items VALUES(1,'甲',unixepoch('now','+2 days')),(2,'乙',unixepoch('now','+12 days')),(3,'丙',unixepoch('now','-1 day'));
