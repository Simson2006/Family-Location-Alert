'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addConstraint('locations', {
            fields: ['place_name', 'latitude', 'longitude'],
            type: 'unique',
            name: 'unique_location_name_coordinates'
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.removeConstraint(
            'locations',
            'unique_location_name_coordinates'
        );
    }
};