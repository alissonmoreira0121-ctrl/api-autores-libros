import { Router } from "express";
import {
  crearAutor,
  obtenerAutores,
  obtenerAutorPorId,
  actualizarAutor,
  eliminarAutor,
} from "../controller/AutorController.js";

const router = Router();

router.post("/autores", crearAutor);
router.get("/autores", obtenerAutores);
router.get("/autores/:id", obtenerAutorPorId);
router.put("/autores/:id", actualizarAutor);
router.delete("/autores/:id", eliminarAutor);

export default router;