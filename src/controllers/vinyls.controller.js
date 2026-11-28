import * as vinylsService from "../services/vinyls.service.js";

export const getVinyls = async (req, res) => {
  try {
    const vinyls = await vinylsService.getAll();
    res.json(vinyls);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

export const getVinyl = async (req, res) => {
  try {
    const vinyl = await vinylsService.getById(req.params.id);
    res.json(vinyl);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

export const createVinyl = async (req, res) => {
  try {
    const nuevo = await vinylsService.createVinyl(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

export const updateVinyl = async (req, res) => {
  try {
    const actualizado = await vinylsService.updateVinyl(req.params.id, req.body);
    res.json(actualizado);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};

export const deleteVinyl = async (req, res) => {
  try {
    await vinylsService.deleteVinyl(req.params.id);
    res.json({ mensaje: "Vinilo eliminado correctamente" });
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
};
