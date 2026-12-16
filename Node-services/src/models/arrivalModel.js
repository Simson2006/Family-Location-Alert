
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js');

const Arrival = sequelize.define(
    'Arrival',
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
            references: {
                model: 'family_members',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE'
        },

        location_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'locations',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE'
        },

        event_type: {
            type: DataTypes.ENUM('ENTER', 'EXIT'),
            allowNull: false
        },

        event_time: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        }
    },
    {
        tableName: 'arrivals',
        timestamps: false
    }
);

module.exports = Arrival;
