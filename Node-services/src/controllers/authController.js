const authService=require("../services/authService.js");

const login=async (req,res,next)=>
{
    try
    {
        const user=await authService.loginUser(req.body.email,req.body.password);

        req.session.regenerate((err)=>{
            if(err) return next(err)

            req.session.userId=user.id;
            req.session.save((err)=>{
                if(err) return next(err);
            
            return res.status(200).json({
                success:true ,
                message:"Login successfull"
                });

            });
        });
    }
    catch (error)
    {
        next(error);
    }
}


const logout=(req ,res ,next)=>
{
    req.session.destroy((err)=>
    {
        if(err) return next(err);

        res.clearCookie("connect.sid");
        return res.status(200).json({
            success:true ,
            message:"Logout successful"
        });

    });
}

const getCurrentUser=(req,res)=>
{
    return res.status(200).json({
        success:true ,
        user:{
            id:req.user.id  ,
            email:req.user.email
        }
    });
}

module.exports={login,logout,getCurrentUser};