import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  process.env.DB_NAME || "epublication",
  process.env.DB_USER || "saikat",
  process.env.DB_PASS || "saikat_password",
  {
    host: process.env.DB_HOST || "127.0.0.1",
    dialect: "postgres",
    logging: false,     // Disable SQL logs in console
  },
);

export default sequelize;
