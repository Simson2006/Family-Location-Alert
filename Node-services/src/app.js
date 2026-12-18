const express=require('express');
const cors=require('cors');
const session=require('express-session');
const app=express();

const errorMiddleware = require('./middleware/errorMiddleware.js');
const notFoundMiddleware=require('./middleware/notFoundMiddleware.js')

const authRoutes= require("./routes/authRoutes.js");
const locationRoutes = require('./routes/locationRoutes.js');


app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
app.use(express.json());
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 1000 * 60 * 30
    }
}));

app.use('/api/auth', authRoutes);
app.use('/api/locations',locationRoutes);   

app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;