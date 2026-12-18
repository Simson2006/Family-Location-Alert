'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.changeColumn('locations', 'radius_meters', {
            type: Sequelize.INTEGER,
            allowNull: false,
            defaultValue: 100
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.changeColumn('locations', 'radius_meters', {
            type: Sequelize.INTEGER,
            allowNull: false,
            defaultValue: null
        });
    }
};