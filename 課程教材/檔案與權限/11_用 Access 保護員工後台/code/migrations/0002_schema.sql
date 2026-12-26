CREATE TABLE requests(id INTEGER PRIMARY KEY,nonce TEXT UNIQUE,email TEXT,message TEXT,status TEXT DEFAULT '新件',created INTEGER);
