require('dotenv').config();
const app = require('./src/app');
const db = require('./src/models');

const PORT = process.env.PORT || 3000;

// Initialize server
const startServer = async () => {
    try {
        // Test database connection (no sync - migrations handle schema)
        await db.sequelize.authenticate();
        console.log('Database connection established successfully.');

        // Start Express server
        app.listen(PORT, () => {
            console.log('='.repeat(50));
            console.log('Remedial UTS - Library System');
            console.log('='.repeat(50));
            console.log(`Server running on port ${PORT}`);
            console.log(`URL: http://localhost:${PORT}`);
            console.log('='.repeat(50));
            console.log('');
            console.log('NOTE: Database schema managed via migrations.');
            console.log('Run: npx sequelize-cli db:migrate');
            console.log('='.repeat(50));
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

// Handle graceful shutdown
process.on('SIGINT', async () => {
    console.log('\n\nShutting down gracefully...');
    await db.sequelize.close();
    process.exit(0);
});

process.on('SIGTERM', async () => {
    console.log('\n\nShutting down gracefully...');
    await db.sequelize.close();
    process.exit(0);
});

// Start the server
startServer();
