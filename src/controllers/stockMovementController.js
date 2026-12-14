import {
    getMovements as findMovements,
    registerEntry,
    registerExit
} from '../services/stockMovementServices.js'


import stockMovementSchema from '../validators/stockMovementSchema.js'

async function getMovements(req, res, next) {
    try{
    const movements = await findMovements()
    res.status(200).json(movements)
    }
    catch(err){
        next(err)
    }
}

async function fabricEntry(req, res, next) {
    try{
        const data = stockMovementSchema.parse(req.body)

        const movement = await registerEntry(data.fabric, data.quantity)

        res.status(201).json(movement)

    }
    catch(err){
        next(err)
    }
}

async function fabricExit(req, res, next) {
    try{
        const data = stockMovementSchema.parse(req.body)

        const movement = await registerExit(data.fabric, data.quantity)

        res.status(201).json(movement)

    }
    catch(err){
        next(err)
    }
}

export {
    getMovements,
    fabricEntry,
    fabricExit
}
