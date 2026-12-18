const bcrypt=require('bcrypt');
const User=require('../models/userModel.js');

const loginUser= async (email,password)=>
{
    const error = new Error("Invalid email or password");
    error.statusCode = 401;

    const user=await User.findOne({
        where: {email}
    });

    if(!user)
    {
        throw error;
    }

    const isPasswordValid= await bcrypt.compare(password,user.password_hash);

    if(!isPasswordValid)
    {
        throw error;
    }

    return {
        id:user.id,
        email:user.email
    };

};

module.exports={ loginUser };