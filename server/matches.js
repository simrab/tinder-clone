const { db } = require('./db');

function getMatchedUsers(callback) {
  db.all(`SELECT u.* FROM users u JOIN matches m ON u.id = m.user_id`, [], (err, rows) => {
    if (err) return callback(err);
    const results = rows.map(row => ({
      gender: row.gender,
      name: { title: row.title, first: row.first, last: row.last },
      location: {
        street: { number: row.street_number, name: row.street_name },
        city: row.city,
        state: row.state,
        country: row.country,
        postcode: row.postcode,
        coordinates: { latitude: row.latitude, longitude: row.longitude },
        timezone: { offset: row.timezone_offset, description: row.timezone_description }
      },
      email: row.email,
      login: {
        uuid: row.uuid,
        username: row.username,
        password: row.password,
        salt: row.salt,
        md5: row.md5,
        sha1: row.sha1,
        sha256: row.sha256
      },
      dob: { date: row.dob_date, age: row.dob_age },
      registered: { date: row.registered_date, age: row.registered_age },
      phone: row.phone,
      cell: row.cell,
      id: { name: row.id_name, value: row.id_value },
      picture: {
        large: row.picture_large,
        medium: row.picture_medium,
        thumbnail: row.picture_thumbnail
      },
      nat: row.nat
    }));
    callback(null, results);
  });
}

function addMatch(userData, callback) {
  // If only user_id is provided (backward compatibility)
  if (typeof userData === 'number' || (typeof userData === 'object' && Object.keys(userData).length === 1 && 'user_id' in userData)) {
    const user_id = typeof userData === 'number' ? userData : userData.user_id;
    db.get(`SELECT id FROM users WHERE id = ?`, [user_id], (err, user) => {
      if (err) return callback(err);
      if (!user) return callback(new Error('User not found'));
      db.run(`INSERT OR IGNORE INTO matches (user_id) VALUES (?)`, [user_id], function(err) {
        if (err) return callback(err);
        callback(null, { success: true, matchId: this.lastID });
      });
    });
  } 
  // If full user data is provided
  else {
    const user = userData;
    // First insert or update the user
    db.run(`
      INSERT OR REPLACE INTO users (
        gender, title, first, last, email, username, uuid, password, salt, md5, sha1, sha256,
        dob_date, dob_age, registered_date, registered_age, phone, cell, id_name, id_value,
        picture_large, picture_medium, picture_thumbnail, nat, street_number, street_name,
        city, state, country, postcode, latitude, longitude, timezone_offset, timezone_description
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      user.gender,
      user.name.title,
      user.name.first,
      user.name.last,
      user.email,
      user.login.username,
      user.login.uuid,
      user.login.password,
      user.login.salt,
      user.login.md5,
      user.login.sha1,
      user.login.sha256,
      user.dob.date,
      user.dob.age,
      user.registered.date,
      user.registered.age,
      user.phone,
      user.cell,
      user.id.name,
      user.id.value,
      user.picture.large,
      user.picture.medium,
      user.picture.thumbnail,
      user.nat,
      user.location.street.number,
      user.location.street.name,
      user.location.city,
      user.location.state,
      user.location.country,
      user.location.postcode.toString(),
      user.location.coordinates.latitude,
      user.location.coordinates.longitude,
      user.location.timezone.offset,
      user.location.timezone.description
    ], function(err) {
      if (err) return callback(err);
      
      // Get the user id
      db.get(`SELECT id FROM users WHERE email = ?`, [user.email], (err, userRecord) => {
        if (err) return callback(err);
        if (!userRecord) return callback(new Error('Failed to retrieve user after insertion'));
        
        // Add to matches
        db.run(`INSERT OR IGNORE INTO matches (user_id) VALUES (?)`, [userRecord.id], function(err) {
          if (err) return callback(err);
          callback(null, { success: true, user: userRecord });
        });
      });
    });
  }
}


function resetMatches(callback) {
  db.run(`DELETE FROM matches`, function(err) {
    if (err) return callback ? callback(err) : console.error('Error resetting matches:', err);
    callback ? callback(null, { success: true }) : console.log('Matches table reset successfully.');
  });
}

module.exports = { getMatchedUsers, addMatch, resetMatches };
