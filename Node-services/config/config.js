
//This file is to configure the database for sequelize cli  for migration

const path = require('path');

require('dotenv').config({
    path: path.resolve(__dirname, '../.env')
});

module.exports = {
    development: {
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        dialect: 'mysql',
        logging: false,

        dialectOptions: {
            ssl: {
                minVersion: 'TLSv1.2'
            }
        }
    }
};
