const mysql = require("mysql2");

let retryCount = 0;
const maxRetries = 5;
const initialDelay = 2000; // 2 seconds

function createConnection() {
  const db = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "", // XAMPP MySQL default has no password
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

  db.connect((err) => {
    if (err) {
      console.error(`❌ Database connection failed (Attempt ${retryCount + 1}/${maxRetries}):`, err.code || err.message);

      if (retryCount < maxRetries) {
        retryCount++;
        const delay = initialDelay * Math.pow(2, retryCount - 1); // Exponential backoff
        console.log(`⏳ Retrying in ${delay / 1000} seconds...`);
        console.log(`📝 Make sure XAMPP MySQL is running on localhost:3306`);
        setTimeout(() => {
          console.log(`🔄 Reconnection attempt ${retryCount}...`);
          createConnection();
        }, delay);
      } else {
        console.error("❌ Max retries reached. Please check:");
        console.error("   1. XAMPP Control Panel - MySQL should be 'Running'");
        console.error("   2. MySQL is configured to run on port 3306");
        console.error("   3. No firewall blocking localhost:3306");
        process.exit(1);
      }
    } else {
      console.log("✅ Connected to MySQL");
      retryCount = 0; // Reset retry count on successful connection

      // Create database if it doesn't exist
      db.query("CREATE DATABASE IF NOT EXISTS hopebridge", (err) => {
        if (err) {
          console.error("❌ Error creating database:", err.message);
        } else {
          console.log("✅ Database 'hopebridge' created or already exists");

          // Switch to the database
          db.changeUser({ database: "hopebridge" }, (err) => {
            if (err) {
              console.error("❌ Error switching to database:", err.message);
            } else {
              console.log("✅ Switched to database 'hopebridge'");
              initializeTables(db);
            }
          });
        }
      });
    }
  });

  return db;
}

function initializeTables(db) {
  const tables = [
    {
      name: "children",
      sql: `
        CREATE TABLE IF NOT EXISTS children (
          id INT AUTO_INCREMENT PRIMARY KEY,
          FirstName VARCHAR(255) NOT NULL,
          LastName VARCHAR(255) NOT NULL,
          DateOfBirth DATE,
          Gender VARCHAR(10),
          DateRescued DATE,
          Status VARCHAR(255)
        )
      `,
    },
    {
      name: "rehabilitation",
      sql: `
        CREATE TABLE IF NOT EXISTS rehabilitation (
          id INT AUTO_INCREMENT PRIMARY KEY,
          childId INT,
          status VARCHAR(255),
          startDate DATE,
          notes TEXT,
          FOREIGN KEY (childId) REFERENCES children(id)
        )
      `,
    },
    {
      name: "education",
      sql: `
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
      `,
    },
    {
      name: "donations",
      sql: `
        CREATE TABLE IF NOT EXISTS donations (
          id INT AUTO_INCREMENT PRIMARY KEY,
          donorName VARCHAR(255),
          amount DECIMAL(10,2) NOT NULL,
          donationDate DATE,
          purpose VARCHAR(255),
          notes TEXT
        )
      `,
    },
    {
      name: "contact",
      sql: `
        CREATE TABLE IF NOT EXISTS contact (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) NOT NULL,
          subject VARCHAR(255) NOT NULL,
          message TEXT NOT NULL,
          submittedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `,
    },
  ];

  let completed = 0;
  tables.forEach((table) => {
    db.query(table.sql, (err) => {
      if (err) {
        console.error(`❌ Error creating table '${table.name}':`, err.message);
      } else {
        console.log(`✅ Table '${table.name}' created or already exists`);
      }
      completed++;
      if (completed === tables.length) {
        console.log("🎉 Database initialization complete!");
      }
    });
  });
}

const db = createConnection();

module.exports = db;