
'use strict';

/**
 * @type {import('sequelize-cli').Migration}
 */
module.exports = {

    // Runs when migration is executed
    async up(queryInterface, Sequelize) {

        await queryInterface.createTable('users', {

            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            email: {
                type: Sequelize.STRING(255),
                allowNull: false,
                unique: true
            },

            password_hash: {
                type: Sequelize.STRING,
                allowNull: false
            },

            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.NOW
            }
        });
    },

    // Runs when migration is rolled back
    async down(queryInterface, Sequelize) {

        await queryInterface.dropTable('users');
    }
};
