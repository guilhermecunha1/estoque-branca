import StockMovement from "../models/StockMovement.js";
import Fabric from "../models/Fabric.js";
import mongoose from "mongoose";

async function getMovements() {
    return await StockMovement.find().sort({createdAt: -1})
}

async function registerEntry(id, quantity) {
    
    return await registerMovement('entry', id, quantity)

}

async function registerExit(id, quantity) {
    
    return await registerMovement('exit', id, quantity)

}

async function registerMovement(type, id, quantity) {

    const session = await mongoose.startSession()
    let movement

    try {
        await session.withTransaction(async () => {

            const fabric = await Fabric.findOne({
                _id: id,
                active: true
            }).session(session)

            if (!fabric) {
                const err = new Error('Tecido não encontrado.')
                err.statusCode = 404
                throw err
            }

            if (type === 'exit' && fabric.quantity < quantity) {
                const err = new Error('Estoque insuficiente para a retirada.')
                err.statusCode = 409
                throw err
            }

            if (type === 'entry') {
                fabric.quantity += quantity
            } else {
                fabric.quantity -= quantity
            }

            await fabric.save({ session })

            const fabricSnapshot = {
                name: fabric.name,
                color: fabric.color,
                supplier: fabric.supplier
            }

            const [createdMovement] = await StockMovement.create(
                [{
                    fabric: fabric._id,
                    type,
                    quantity,
                    fabricSnapshot
                }],
                { session }
            )

            movement = createdMovement
        })

        return movement

    } finally {
        await session.endSession()
    }
}

export {
    getMovements,
    registerEntry, 
    registerExit

}
