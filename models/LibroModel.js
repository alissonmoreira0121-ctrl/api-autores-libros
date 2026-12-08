import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";
import { AutorModel } from "./AutorModel.js";

export const LibroModel = sequelize.define(
  "libros",
  {
    id: {
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER,
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    genero: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    anioPublicacion: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    autorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: AutorModel,
        key: "id",
      },
    },
  },
  {
    timestamps: false,
  }
);

// Definición de relaciones (1 a muchos)
AutorModel.hasMany(LibroModel, {
  foreignKey: "autorId",
  as: "libros",
});

LibroModel.belongsTo(AutorModel, {
  foreignKey: "autorId",
  as: "autor",
});