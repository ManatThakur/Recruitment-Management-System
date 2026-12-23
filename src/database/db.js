const mongoose=require('mongoose');

let connectionPromise;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return;
    }

    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
        throw new Error('MONGO_URI environment variable is not set');
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(mongoUri)
            .then(() => {
                console.log('MongoDB connected');
            })
            .finally(() => {
                connectionPromise = undefined;
            });
    }

    await connectionPromise;
};

module.exports=connectDB;