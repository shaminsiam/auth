import dns from 'dns';

dns.setServers(['8.8.8.8']);

import app from './app.js';
import connectDB from './config/database.js';

const startServer = async () => {
    try {
        await connectDB();

        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        });

    } catch (error) {
        console.log('Database connection failed:', error.message);
    }
};

startServer();