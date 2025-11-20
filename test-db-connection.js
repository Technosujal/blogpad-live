const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
    console.log('Testing MongoDB Atlas connection...');
    console.log('Connection string:', process.env.MONGODB_URI.replace(/:[^:@]*@/, ':****@'));
    
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 5000
        });
        
        console.log('✅ MongoDB Atlas connection successful!');
        console.log('Database name:', mongoose.connection.db.databaseName);
        
        // Test a simple operation
        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log('Available collections:', collections.map(c => c.name));
        
        await mongoose.disconnect();
        console.log('Connection test completed successfully.');
        
    } catch (error) {
        console.log('❌ MongoDB Atlas connection failed:');
        
        if (error.message.includes('ENOTFOUND')) {
            console.log('- Internet connection issue or DNS resolution failed');
        } else if (error.message.includes('Authentication failed')) {
            console.log('- Database credentials are incorrect');
        } else if (error.message.includes('IP not whitelisted')) {
            console.log('- Your IP address is not whitelisted in MongoDB Atlas');
        } else if (error.message.includes('serverSelectionTimeoutMS')) {
            console.log('- Connection timeout - cluster might be paused or unreachable');
        }
        
        console.log('Error details:', error.message);
    }
}

testConnection();