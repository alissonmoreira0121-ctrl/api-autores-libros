import { AutorModel } from "../models/AutorModel.js";
import { LibroModel } from "../models/LibroModel.js";

// Crear autor (POST)
export const crearAutor = async (req, res) => {
  try {
    const { nombre, nacionalidad } = req.body;
    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({ message: "El nombre del autor es obligatorio." });
    }

    const nuevoAutor = await AutorModel.create({ nombre, nacionalidad });
    return res.status(201).json({
      message: "Autor creado correctamente",
      data: nuevoAutor,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al crear el autor", error: error.message });
  }
};

// Obtener todos los autores con sus libros (GET)
export const obtenerAutores = async (req, res) => {
  try {
    const autores = await AutorModel.findAll({
      include: [{ model: LibroModel, as: "libros" }],
    });
    return res.status(200).json(autores);
  } catch (error) {
    return res.status(500).json({ message: "Error al obtener autores", error: error.message });
  }
};

// Obtener un autor por ID con sus libros (GET)
export const obtenerAutorPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const autor = await AutorModel.findByPk(id, {
      include: [{ model: LibroModel, as: "libros" }],
    });

    if (!autor) {
      return res.status(404).json({ message: "Autor no encontrado" });
    }
    return res.status(200).json(autor);
  } catch (error) {
    return res.status(500).json({ message: "Error al buscar el autor", error: error.message });
  }
};

// Actualizar autor (PUT)
export const actualizarAutor = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, nacionalidad, estado } = req.body;

    const autor = await AutorModel.findByPk(id);
    if (!autor) {
      return res.status(404).json({ message: "Autor no encontrado" });
    }

    if (nombre !== undefined && nombre.trim() === "") {
      return res.status(400).json({ message: "El nombre no puede estar vacío." });
    }

    await autor.update({ nombre, nacionalidad, estado });
    return res.status(200).json({
      message: "Autor actualizado correctamente",
      data: autor,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al actualizar el autor", error: error.message });
  }
};

// Eliminar autor (DELETE)
export const eliminarAutor = async (req, res) => {
  try {
    const { id } = req.params;
    const autor = await AutorModel.findByPk(id);

    if (!autor) {
      return res.status(404).json({ message: "Autor no encontrado" });
    }

    await autor.destroy();
    return res.status(200).json({ message: "Autor eliminado correctamente" });
  } catch (error) {
    return res.status(500).json({
      message: "Error al eliminar el autor (verifique que no tenga libros asociados)",
      error: error.message,
    });
  }
};