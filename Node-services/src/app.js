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

// Vercel sits behind a proxy, so this must come before session()
app.set("trust proxy", 1);

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use(express.json());

app.use(session({
    store: sessionStore,
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    proxy: true,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        maxAge: 1000 * 60 * 30
    }
}));

const errorMiddleware = require("./middleware/errorMiddleware.js");
const notFoundMiddleware = require("./middleware/notFoundMiddleware.js");

const authRoutes = require("./routes/authRoutes.js");
const locationRoutes = require("./routes/locationRoutes.js");

// Quick health check (also tests the database connection)
app.get("/api/health", async (req, res) => {
    try {
        await sequelize.authenticate();
        res.json({ success: true, db: "connected" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, db: "failed" });
    }
});

app.use("/api/auth", authRoutes);
app.use("/api/locations", locationRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;