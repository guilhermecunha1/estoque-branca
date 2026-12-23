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

            const amount = type === "entry" ? quantity : -quantity

            const filter = {
                _id: id,
                active: true
            }

            if(type === "exit"){
                filter.quantity = {$gte : quantity}
            }

            const fabric = await Fabric.findOneAndUpdate(
            filter,
            {$inc: {quantity: amount}},
            { returnDocument: 'after', session }
            )

        if(!fabric){

            const exists = await Fabric.findOne({
                _id: id,
                active: true
            }).session(session)
            
            //Tecido nao existe
            if(!exists){
                const err = new Error('Tecido não encontrado, tente novamente mais tarde.')
                err.statusCode = 404
                throw err
            }

            //Estoque insuficiente
            const err = new Error('Estoque insuficiente para realizar a retirada.')
            err.statusCode = 409
            throw err
               
    }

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
