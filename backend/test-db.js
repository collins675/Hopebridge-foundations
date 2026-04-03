const mysql = require("mysql2");

console.log("🔍 Testing MySQL connection...\n");

const connection = mysql.createConnection({
    host: "127.0.0.1",
    port: 3306,
    user: "root",
    password: "",
});

connection.connect((err) => {
    if (err) {
        console.error("❌ Connection Error:", err.message);
        console.error("Error Code:", err.code);
        console.error("\n📋 Troubleshooting steps:");
        console.error("1. Open XAMPP Control Panel");
        console.error("2. Make sure MySQL is 'Running' (green)");
        console.error("3. Click 'Config' button for MySQL");
        console.error("4. Look for 'skip-networking' in my.ini - it should be commented out (#skip-networking)");
        console.error("5. If you find 'skip-networking' without #, add # before it and restart MySQL");
        process.exit(1);
    } else {
        console.log("✅ Successfully connected to MySQL!");

        // Test query
        connection.query("SELECT VERSION()", (err, results) => {
            if (err) {
                console.error("❌ Query Error:", err.message);
            } else {
                console.log("✅ MySQL Version:", results[0]["VERSION()"]);
            }
            connection.end();
            process.exit(0);
        });
    }
});
