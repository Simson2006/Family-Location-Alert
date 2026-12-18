
const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const Location = sequelize.define(
    "Location",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        place_name: {
            type: DataTypes.STRING(255),
            allowNull: false
        },

        latitude: {
            type: DataTypes.DECIMAL(10, 7),
            allowNull: false
        },

        longitude: {
            type: DataTypes.DECIMAL(10, 7),
            allowNull: false
        },

        radius_meters: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 100
        },

        created_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            allowNull: false
        }
    },
    {
        tableName: "locations",
        timestamps: false,

        indexes: [
            {
                unique: true,
                name: "unique_location_name_coordinates",
                fields: ["place_name", "latitude", "longitude"]
            }
        ]
    }
);

module.exports = Location;
