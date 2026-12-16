
'use strict';

/**
 * @type {import('sequelize-cli').Migration}
 */
module.exports = {

    async up(queryInterface, Sequelize) {

        await queryInterface.createTable('family_members', {

            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            name: {
                type: Sequelize.STRING(255),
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

        await queryInterface.dropTable('family_members');

    }
};
