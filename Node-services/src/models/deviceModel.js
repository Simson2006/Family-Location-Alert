
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js');

const Device = sequelize.define(
    'Device',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        member_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            unique: true,
            references: {
                model: 'family_members',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE'
        },

        fcm_token: {
            type: DataTypes.TEXT,
            allowNull: false
        },

        created_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            allowNull: false
        }
    },
    {
        tableName: 'devices',
        timestamps: false
    }
);

module.exports = Device;
