const User=require('../models/userModel.js');

const isAuthenticated=async (req,res,next)=>
{
    try{

        if(!req.session || !req.session.userId)
        {
            return res.status(401).json({
                success:false ,
                message:"Please login first"
            });
        }

        const user=await User.findByPk(req.session.userId);

        if(!user)
        {
             return res.status(401).json({
                success: false,
                message: 'User not found. Please login again'
            });
        }

        req.user=user;
        next();
    }
    catch (error)
    {
        next(error);
    }
}

module.exports = {isAuthenticated};