const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) throw err;
});

function initDb() {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    gender TEXT,
    title TEXT,
    first TEXT,
    last TEXT,
    email TEXT,
    username TEXT,
    uuid TEXT,
    password TEXT,
    salt TEXT,
    md5 TEXT,
    sha1 TEXT,
    sha256 TEXT,
    dob_date TEXT,
    dob_age INTEGER,
    registered_date TEXT,
    registered_age INTEGER,
    phone TEXT,
    cell TEXT,
    id_name TEXT,
    id_value TEXT,
    picture_large TEXT,
    picture_medium TEXT,
    picture_thumbnail TEXT,
    nat TEXT,
    street_number INTEGER,
    street_name TEXT,
    city TEXT,
    state TEXT,
    country TEXT,
    postcode TEXT,
    latitude TEXT,
    longitude TEXT,
    timezone_offset TEXT,
    timezone_description TEXT
  )`);
  db.run(`CREATE TABLE IF NOT EXISTS matches (
    user_id INTEGER PRIMARY KEY,
    FOREIGN KEY(user_id) REFERENCES users(id)
  )`);
}

module.exports = { db, initDb };
