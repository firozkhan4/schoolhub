import { Sequelize } from "sequelize"


const sequelize = new Sequelize(
  'schoolhub_mrbd',
  'schoolhub_mrbd_user',
  '7AW3hRmbmyi4D8SrEoy5wpYytxPugkBg',
  {
    host: 'dpg-d4dbi9adbo4c73dnuht0-a.oregon-postgres.render.com',
    dialect: 'postgres',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false // Required for Render.com PostgreSQL
      }
    },
    logging: process.env.NODE_ENV === 'development' ? console.log : false, // Enable logging only in development
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    retry: {
      match: [
        /ETIMEDOUT/,
        /EHOSTUNREACH/,
        /ECONNRESET/,
        /ECONNREFUSED/,
        /ETIMEDOUT/,
        /ESOCKETTIMEDOUT/,
        /EHOSTUNREACH/,
        /EPIPE/,
        /EAI_AGAIN/,
        /SequelizeConnectionError/,
        /SequelizeConnectionRefusedError/,
        /SequelizeHostNotFoundError/,
        /SequelizeHostNotReachableError/,
        /SequelizeInvalidConnectionError/,
        /SequelizeConnectionTimedOutError/
      ],
      max: 3 // Maximum retry attempts
    }
  }
);

async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
    // await sequelize.sync();
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

async function checkConnection() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection is healthy.');
    return true;
  } catch (error) {
    console.error('❌ Database connection check failed:', error.message);
    return false;
  }
}

export {
  sequelize,
  connectDB,
  checkConnection
}
