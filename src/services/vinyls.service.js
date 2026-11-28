import * as vinylsModel from "../models/vinyls.model.js";

const validarTexto = (valor, campo) => {
  if (typeof valor !== "string" || valor.trim() === "") {
    const error = new Error(`El campo ${campo} debe ser un texto no vacío`);
    error.status = 400;
    throw error;
  }
};

export const getAll = async () => {
  return await vinylsModel.findAll();
};

export const getById = async (id) => {
  const vinyl = await vinylsModel.findById(id);
  if (!vinyl) {
    const error = new Error("Vinilo no encontrado");
    error.status = 404;
    throw error;
  }
  return vinyl;
};

export const createVinyl = async (data) => {
  const { name, price, genre } = data;

  if (name === undefined || price === undefined || genre === undefined) {
    const error = new Error("Faltan campos obligatorios: name, price, genre");
    error.status = 400;
    throw error;
  }

  validarTexto(name, "name");
  validarTexto(genre, "genre");

  if (typeof price !== "number" || price <= 0) {
    const error = new Error("El precio debe ser un número positivo");
    error.status = 400;
    throw error;
  }

  return await vinylsModel.create(data);
};

export const updateVinyl = async (id, data) => {
  const vinyl = await vinylsModel.findById(id);
  if (!vinyl) {
    const error = new Error("Vinilo no encontrado");
    error.status = 404;
    throw error;
  }

  if (!data || Object.keys(data).length === 0) {
    const error = new Error("No se enviaron campos para actualizar");
    error.status = 400;
    throw error;
  }

  if (data.name !== undefined) {
    validarTexto(data.name, "name");
  }

  if (data.genre !== undefined) {
    validarTexto(data.genre, "genre");
  }

  if (data.price !== undefined && (typeof data.price !== "number" || data.price <= 0)) {
    const error = new Error("El precio debe ser un número positivo");
    error.status = 400;
    throw error;
  }

  await vinylsModel.update(id, data);
  return { ...vinyl, ...data };
};

export const deleteVinyl = async (id) => {
  const vinyl = await vinylsModel.findById(id);
  if (!vinyl) {
    const error = new Error("Vinilo no encontrado");
    error.status = 404;
    throw error;
  }
  await vinylsModel.remove(id);
  return vinyl;
};
