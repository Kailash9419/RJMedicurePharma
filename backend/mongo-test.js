const mongoose = require('mongoose');

(async () => {
    console.log("Testing MongoDB Connections locally...");
    try {
        console.log("Trying 127.0.0.1...");
        await mongoose.connect('mongodb://127.0.0.1:27017/medicure', { serverSelectionTimeoutMS: 2000 });
        console.log("✅ 127.0.0.1 SUCCESS");
        process.exit(0);
    } catch(e) {
        console.log("❌ 127.0.0.1 FAILED:", e.message);
    }

    try {
        console.log("Trying localhost...");
        await mongoose.connect('mongodb://localhost:27017/medicure', { serverSelectionTimeoutMS: 2000 });
        console.log("✅ localhost SUCCESS");
        process.exit(0);
    } catch(e) {
        console.log("❌ localhost FAILED:", e.message);
    }
    
    process.exit(1);
})();
