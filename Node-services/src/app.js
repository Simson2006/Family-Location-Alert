const express=require('express');
const cors=require('cors');
const app=express();
const errorMiddleware = require('./middleware/errorMiddleware.js');
const notFoundMiddleware=require('./middleware/notFoundMiddleware.js')

app.use(cors({origin:process.env.FRONTEND_URL}));
app.use(express.json());

app.get('/',(req,res)=>
{
    res.status(200).json({message:"Family Location Tracker ALert API is running"});

});

app.get('/test-error', (req, res, next) => {
    const error = new Error('Testing error middleware');
    error.statusCode = 400;

    next(error);
});


app.use(errorMiddleware);
app.use(notFoundMiddleware);
module.exports = app;