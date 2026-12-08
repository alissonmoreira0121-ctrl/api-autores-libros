import express from "express";
import cors from "cors";
import { PORT } from "./config/config.js";
import { sequelize } from "./db/conexion.js";

import "./models/AutorModel.js";
import "./models/LibroModel.js";

import autorRouter from "./router/AutorRouter.js";
import libroRouter from "./router/LibroRouter.js";

const _PORT = PORT || 3000;
const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", autorRouter);
app.use("/api", libroRouter);

const main = async () => {
  try {
    await sequelize.authenticate();
    console.log("Base de datos conectada.");
    await sequelize.sync({ alter: true });
    app.listen(_PORT, () => {
      console.log(`Servidor corriendo en el puerto => ${_PORT}`);
    });
  } catch (error) {
    console.log(`Error ${error}`);
  }
};

main();