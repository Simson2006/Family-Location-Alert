const bcrypt = require('./node_modules/bcrypt');
const { Sequelize } = require('./node_modules/sequelize');
const dotenv = require('./node_modules/dotenv');
dotenv.config();

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  dialect: 'mysql',
  dialectOptions: {
    ssl: { minVersion: 'TLSv1.2' }
  },
  logging: false,
});

async function main() {
  const hash = await bcrypt.hash('password123', 10);
  await sequelize.query(
    `INSERT INTO users (email, password_hash, created_at) VALUES (?, ?, NOW())`,
    { replacements: ['admin@family.com', hash] }
  );
  console.log('User created: admin@family.com / password123');
  await sequelize.close();
}

main().catch(e => { console.error(e.message); process.exit(1); });
