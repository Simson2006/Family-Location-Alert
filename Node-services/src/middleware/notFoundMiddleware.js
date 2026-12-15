function notFoundMiddleware(req,res,next)
{
    res.status(404).json({error:`Route not found ${req.orginalURL}`});
}

module.exports=notFoundMiddleware;