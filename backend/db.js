const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // XAMPP MySQL default has no password
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL");
    // Create database if it doesn't exist
    db.query("CREATE DATABASE IF NOT EXISTS hopebridge", (err) => {
      if (err) {
        console.error("Error creating database:", err);
      } else {
        console.log("Database 'hopebridge' created or already exists");
        // Switch to the database
        db.changeUser({ database: "hopebridge" }, (err) => {
          if (err) {
            console.error("Error switching to database:", err);
          } else {
            console.log("Switched to database 'hopebridge'");
            // Create table if it doesn't exist
            const createTableSQL = `
              CREATE TABLE IF NOT EXISTS children (
                id INT AUTO_INCREMENT PRIMARY KEY,
                FirstName VARCHAR(255) NOT NULL,
                LastName VARCHAR(255) NOT NULL,
                DateOfBirth DATE,
                Gender VARCHAR(10),
                DateRescued DATE,
                Status VARCHAR(255)
              )
            `;
            db.query(createTableSQL, (err) => {
              if (err) {
                console.error("Error creating table:", err);
              } else {
                console.log("Table 'children' created or already exists");
                // Create rehabilitation table
                const createRehabTableSQL = `
                  CREATE TABLE IF NOT EXISTS rehabilitation (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    childId INT,
                    status VARCHAR(255),
                    startDate DATE,
                    notes TEXT,
                    FOREIGN KEY (childId) REFERENCES children(id)
                  )
                `;
                db.query(createRehabTableSQL, (err) => {
                  if (err) {
                    console.error("Error creating rehabilitation table:", err);
                  } else {
                    console.log("Table 'rehabilitation' created or already exists");
                    // Create education table
                    const createEducationTableSQL = `
                      CREATE TABLE IF NOT EXISTS education (
                        id INT AUTO_INCREMENT PRIMARY KEY,
                        childId INT,
                        schoolName VARCHAR(255),
                        enrollmentDate DATE,
                        grade VARCHAR(50),
                        status VARCHAR(255),
                        notes TEXT,
                        FOREIGN KEY (childId) REFERENCES children(id)
                      )
                    `;
                    db.query(createEducationTableSQL, (err) => {
                      if (err) {
                        console.error("Error creating education table:", err);
                      } else {
                        console.log("Table 'education' created or already exists");
                        // Create donations table
                        const createDonationsTableSQL = `
                          CREATE TABLE IF NOT EXISTS donations (
                            id INT AUTO_INCREMENT PRIMARY KEY,
                            donorName VARCHAR(255),
                            amount DECIMAL(10,2) NOT NULL,
                            donationDate DATE,
                            purpose VARCHAR(255),
                            notes TEXT
                          )
                        `;
                        db.query(createDonationsTableSQL, (err) => {
                          if (err) {
                            console.error("Error creating donations table:", err);
                          } else {
                            console.log("Table 'donations' created or already exists");
                          }
                        });
                      }
                    });
                  }
                });
              }
            });
          }
        });
      }
    });
  }
});

module.exports = db;