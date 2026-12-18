const express=require('express');
const route=express.Router();

const locationFormValidator = require('../validators/locationValidator.js');
const {isAuthenticated}= require('../middleware/authMiddleware.js');
const locationController= require('../controllers/locationController.js');

route.post('/', isAuthenticated,locationFormValidator,locationController.createLocation);
route.get('/:id', isAuthenticated,locationController.getLocation);
route.get('/', isAuthenticated,locationController.getAllLocation);
route.put('/:id', isAuthenticated,locationFormValidator,locationController.updateLocation);
route.delete('/:id', isAuthenticated,locationController.deleteLocation);

module.exports = route;