import { LibroModel } from "../models/LibroModel.js";
import { AutorModel } from "../models/AutorModel.js";

// Crear libro (POST)
export const crearLibro = async (req, res) => {
  try {
    const { titulo, genero, anioPublicacion, autorId } = req.body;

    if (!titulo || !autorId) {
      return res.status(400).json({
        message: "Los campos titulo y autorId son obligatorios.",
      });
    }

    const autorExiste = await AutorModel.findByPk(autorId);
    if (!autorExiste) {
      return res.status(404).json({ message: "El autor indicado no existe." });
    }

    const nuevoLibro = await LibroModel.create({
      titulo,
      genero,
      anioPublicacion,
      autorId,
    });

    return res.status(201).json({
      message: "Libro creado correctamente",
      data: nuevoLibro,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al crear el libro", error: error.message });
  }
};

// Obtener todos los libros con su autor (GET)
export const obtenerLibros = async (req, res) => {
  try {
    const libros = await LibroModel.findAll({
      include: [{ model: AutorModel, as: "autor" }],
    });
    return res.status(200).json(libros);
  } catch (error) {
    return res.status(500).json({ message: "Error al obtener libros", error: error.message });
  }
};

// Obtener libro por ID con su autor (GET)
export const obtenerLibroPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const libro = await LibroModel.findByPk(id, {
      include: [{ model: AutorModel, as: "autor" }],
    });

    if (!libro) {
      return res.status(404).json({ message: "Libro no encontrado" });
    }
    return res.status(200).json(libro);
  } catch (error) {
    return res.status(500).json({ message: "Error al buscar el libro", error: error.message });
  }
};

// Actualizar libro (PUT)
export const actualizarLibro = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, genero, anioPublicacion, autorId } = req.body;

    const libro = await LibroModel.findByPk(id);
    if (!libro) {
      return res.status(404).json({ message: "Libro no encontrado" });
    }

    if (autorId) {
      const autorExiste = await AutorModel.findByPk(autorId);
      if (!autorExiste) {
        return res.status(404).json({ message: "El nuevo autor indicado no existe." });
      }
    }

    await libro.update({ titulo, genero, anioPublicacion, autorId });
    return res.status(200).json({
      message: "Libro actualizado correctamente",
      data: libro,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error al actualizar el libro", error: error.message });
  }
};

// Eliminar libro (DELETE)
export const eliminarLibro = async (req, res) => {
  try {
    const { id } = req.params;
    const libro = await LibroModel.findByPk(id);

    if (!libro) {
      return res.status(404).json({ message: "Libro no encontrado" });
    }

    await libro.destroy();
    return res.status(200).json({ message: "Libro eliminado correctamente" });
  } catch (error) {
    return res.status(500).json({ message: "Error al eliminar el libro", error: error.message });
  }
};