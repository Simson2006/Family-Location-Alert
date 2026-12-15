const dotenv=require("dotenv");
dotenv.config();

const app=require('./src/app.js');
const PORT=process.env.PORT || 5000;

const server = app.listen(PORT, 'localhost', () => {
    console.log(`Server running on port ${PORT}`);
});

server.on('error', (error) => {
    console.error("Server startup error:", error.message);
}); 