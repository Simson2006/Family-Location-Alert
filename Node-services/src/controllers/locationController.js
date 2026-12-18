const locationService= require("../services/locationService.js");

const createLocation = async (req,res,next)=>
{
    try {
            const location=await locationService.createLocation(req.body);
            return res.status(201).json({
                success:true ,
                message:"Location created successfully" ,
                location
            });
    } catch (error) {
        next(error);   
    }
}

const getLocation = async (req,res,next)=>
{
    try {
            const location=await locationService.getLocation(req.params.id);
            return res.status(200).json({
                success:true ,
                message:"Location fetched successfully" ,
                location
            });
    } catch (error) {
        next(error);   
    }
}

const getAllLocation = async (req,res,next) =>
{
      try {
            const locations=await locationService.getAllLocations();
            return res.status(200).json({
                success:true ,
                message:"Locations fetched successfully" ,
                locations
            });
    } catch (error) {
        next(error);   
    }
}

const updateLocation = async (req,res,next) =>
{
    try{

         await locationService.updateLocation(req.params.id,req.body);
            return res.status(200).json({
                success:true ,
                message:"Location updated successfully" ,
            });

    }
    catch (error)
    {
        next(error);
    }
}

const deleteLocation =async (req,res,next) =>
{
     try{

         await locationService.deleteLocation(req.params.id);
            return res.status(200).json({
                success:true ,
                message:"Location deleted successfully"
            });

    }
    catch (error)
    {
        next(error);
    }
    
}

module.exports = {
    createLocation,
    getLocation,
    getAllLocation,
    updateLocation,
    deleteLocation
};