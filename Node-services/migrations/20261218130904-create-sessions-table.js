"use strict";

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable("Sessions", {
            sid: {
                type: Sequelize.STRING(36),
                primaryKey: true,
                allowNull: false
            },
            expires: {
                type: Sequelize.DATE,
                allowNull: true
            },
            data: {
                type: Sequelize.TEXT("long"),
                allowNull: true
            },
            createdAt: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
            },
            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
            }
        });

        await queryInterface.addIndex("Sessions", ["expires"], {
            name: "sessions_expires_index"
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable("Sessions");
    }
};