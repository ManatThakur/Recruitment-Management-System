const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const connectDB=require('./src/database/db');
const app=require('./src/app');
const PORT = process.env.PORT || 3000;

connectDB()
.then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
})
.catch((err) => {
    console.error('Error connecting to the database:', err);
    process.exit(1);
});
