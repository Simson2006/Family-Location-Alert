
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database.js');

const FamilyMember = sequelize.define(
    'FamilyMember',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },

        created_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            allowNull: false
        }
    },
    {
        tableName: 'family_members',
        timestamps: false
    }
);

module.exports = FamilyMember;
