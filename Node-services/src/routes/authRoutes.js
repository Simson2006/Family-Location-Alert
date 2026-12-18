const express = require('express');
const route = express.Router();

const {loginValidator} = require('../validators/authValidator.js');
const {isAuthenticated} = require("../middleware/authMiddleware.js");
const  authController= require("../controllers/authController.js");

route.post("/login",loginValidator,authController.login);
route.post("/logout",isAuthenticated,authController.logout)
route.get("/me",isAuthenticated,authController.getCurrentUser);



module.exports = route;
