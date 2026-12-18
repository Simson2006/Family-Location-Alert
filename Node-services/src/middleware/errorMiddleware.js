
function errorMiddleware(err, req, res, next) {
    console.error(err);

    // Duplicate unique constraint
    if (err.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({
            success: false,
            message: 'This location already exists'
        });
    }

    // Sequelize model validation
    if (err.name === 'SequelizeValidationError') {
        return res.status(400).json({
            success: false,
            message: 'Database validation failed',
            errors: err.errors.map(e => e.message)
        });
    }

    const statusCode = err.statusCode || 500;

    return res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
}

module.exports = errorMiddleware;
