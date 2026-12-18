
const { body, validationResult } = require('express-validator');

const locationFormValidator = [
    body('latitude')
        .notEmpty().withMessage('Latitude is required')
        .bail()
        .isFloat({ min: -90, max: 90 })
        .withMessage('Latitude must be between -90 and +90'),

    body('longitude')
        .notEmpty().withMessage('Longitude is required')
        .bail()
        .isFloat({ min: -180, max: 180 })
        .withMessage('Longitude must be between -180 and +180'),

    body('place_name')
        .trim()
        .notEmpty().withMessage('Location name is required')
        .bail()
        .isLength({ min: 3, max: 100 })
        .withMessage('Location name must be between 3 and 100 characters'),

    body('radius_meters')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Radius must be a positive integer'),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }
];

module.exports = locationFormValidator;
