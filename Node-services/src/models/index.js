
const User = require('./userModel.js');
const FamilyMember = require('./familyMemberModel.js');
const Location = require('./locationModel.js');
const Device = require('./deviceModel.js');
const Arrival = require('./arrivalModel.js');

// FamilyMember - Device (One-to-One)
FamilyMember.hasOne(Device, {
    foreignKey: 'member_id',
    as: 'device'
});

Device.belongsTo(FamilyMember, {
    foreignKey: 'member_id',
    as: 'familyMember'
});

// FamilyMember - Arrival (One-to-Many)
FamilyMember.hasMany(Arrival, {
    foreignKey: 'member_id',
    as: 'arrivals'
});

Arrival.belongsTo(FamilyMember, {
    foreignKey: 'member_id',
    as: 'familyMember'
});

// Location - Arrival (One-to-Many)
Location.hasMany(Arrival, {
    foreignKey: 'location_id',
    as: 'arrivals'
});

Arrival.belongsTo(Location, {
    foreignKey: 'location_id',
    as: 'location'
});

module.exports = {
    User,
    FamilyMember,
    Location,
    Device,
    Arrival
};
