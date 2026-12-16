
'use strict';

/**
 * @type {import('sequelize-cli').Migration}
 */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('locations', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            place_name: {
                type: Sequelize.STRING(255),
                allowNull: false
            },

            latitude: {
                type: Sequelize.DECIMAL(10, 7),
                allowNull: false
            },

            longitude: {
                type: Sequelize.DECIMAL(10, 7),
                allowNull: false
            },

            radius_meters: {
                type: Sequelize.INTEGER,
                allowNull: false
            },

            created_at: {
                type: Sequelize.DATE,
                defaultValue: Sequelize.NOW,
                allowNull: false
            }
        });
    },

    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('locations');
    }
};
