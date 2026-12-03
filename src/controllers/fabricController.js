import {
  createFabric,
  getAllFabrics,
  getFabricById,
  updateFabric,
  deleteFabric,
  findDuplicatedFabric,
} from "../services/fabricServices.js";

import fabricSchema from '../validators/fabricSchema.js'
import { updateFabricSchema } from "../validators/fabricSchema.js";

async function create(req, res, next) {

  try {
    const data = fabricSchema.parse(req.body)
    const existsFabric = await findDuplicatedFabric(data)

    if(existsFabric){
      const error = new Error('Tecido ja registrado, Por favor, verifique os dados enviados.')
      error.statusCode = 409
      return next(error)
    }

    const fabric = await createFabric(data);
    res.status(201).json(fabric);

  } catch (err) {
    next(err)
  }
}

async function findAll(req, res, next) {
  try {
    const fabrics = await getAllFabrics();
    res.status(200).json(fabrics);
  } catch (err) {
    next(err)
  }
}

async function getById(req, res, next) {
  const id = req.params.id;
  try {
    const fabric = await getFabricById(id);

    if (!fabric) {
      const error = new Error('Tecido não encontrado')
      error.statusCode = 404
      return next(error)
    }

    res.status(200).json(fabric);

  } catch (err) {
    next(err)
  }
}

async function update(req, res, next) { //Não pode modificar o quantity !
  const id = req.params.id;
  try {
    const data = updateFabricSchema.parse(req.body)

    const fabric = await updateFabric(id, data);

    if (!fabric) { //!!
      const error = new Error('Tecido não encontrado')
      error.statusCode = 409
      return next(error)
    }

    res.status(200).json(fabric);
    
  } catch (err) {
    next(err)
  }
}

async function exclude(req, res, next) {
  const id = req.params.id;
  try {
    const fabric = await deleteFabric(id);

    if (!fabric) {
      const error = new Error('Tecido não encontrado')
      error.statusCode = 404
      return next(error)
    }
    res.status(200).json(fabric);
  } catch (err) {
    next(err)
  }
}

export { create, findAll, getById, update, exclude };
