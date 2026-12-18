const express = require("express");
const cors = require("cors");
const session = require("express-session");
const SequelizeStore = require("connect-session-sequelize")(session.Store);

const sequelize = require("./config/database.js");

const app = express();

const sessionStore = new SequelizeStore({
    db: sequelize,
    tableName: "Sessions",
    expiration: 30 * 60 * 1000
});

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use(express.json());

app.set("trust proxy", 1);

app.use(session({
    store: sessionStore,
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    proxy: true,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 1000 * 60 * 30
    }
}));

const errorMiddleware = require("./middleware/errorMiddleware.js");
const notFoundMiddleware = require("./middleware/notFoundMiddleware.js");

const authRoutes = require("./routes/authRoutes.js");
const locationRoutes = require("./routes/locationRoutes.js");

app.use("/api/auth", authRoutes);
app.use("/api/locations", locationRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;