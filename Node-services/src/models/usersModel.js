const sequelize = require("../config/database");
const {DataTypes}=require(sequelize);

const User=sequelize.define('User',
    {
        id:{
            type:DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement:true
        },
        email:{
            type:DataTypes.STRING(255),
            allowNull:fasle,
            unique:true
        },
        password:{
            type:DataTypes.STRING(),
            allowNull:false
        },
        created_at:{
            type:DataTypes.DATE,
            defaultValue: DataTypes.NOW,
            allowNull: false
        }
    },
    {
        tableName: 'users',
        timestamps: false
    }  
);

module.exports=User;