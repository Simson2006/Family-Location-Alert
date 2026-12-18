const Location=require ("../models/locationModel.js");

const createLocation =  (locationData)=>
{
    return  Location.create(locationData);
}

const getLocation = async (id) =>
{
    const location=await Location.findByPk(id);
    if(!location)
    {
        const error=new Error("Location not found");
        error.statusCode=404;
        throw error;
    }
    return location;
}

const getAllLocations =  () => {
    return Location.findAll();
};

const updateLocation =async (id,locationData)=>
{
    const location= await getLocation(id);
    await location.update(locationData);
    return location;
}

const deleteLocation =async(id)=>
{
    const location= await getLocation(id);
    await location.destroy();
    return location;
}

module.exports={createLocation,getLocation,getAllLocations,updateLocation,deleteLocation};