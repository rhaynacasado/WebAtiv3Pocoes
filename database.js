import { Sequelize } from "sequelize";

export const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "banco.sqlite", // Salva o banco de dados em um arquivo chamado banco.sqlite
  logging: false
});
