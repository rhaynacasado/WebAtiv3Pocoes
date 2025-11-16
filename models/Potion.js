import { DataTypes } from "sequelize";
import { sequelize } from "../database.js";

const Potion = sequelize.define("Potion", {
  nome: {
    type: DataTypes.STRING,
    unique: true,    // impede nomes repetidos
    allowNull: false // campo obrigatório
  },
  descricao: DataTypes.TEXT,
  imagem: DataTypes.STRING,
  preco: {
    type: DataTypes.INTEGER, // aceita apenas número inteiro
    allowNull: false,        // campo obrigatório
    validate: {
      isInt: true            // garante que é número
    }
  }
});

export default Potion;