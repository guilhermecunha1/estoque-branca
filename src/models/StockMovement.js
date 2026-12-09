import mongoose from "mongoose";
import { required } from "zod/mini";

const stockMovementSchema = new mongoose.Schema({

    fabric:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Fabric',
        required: true,
    },

    type:{
        type: String, enum: ['entry', 'exit'],
        required: true,
    },

    quantity:{
        type: Number,
        required: true,
        min: 1
    },

    fabricSnapshot: { //Copia do produto no momento que a movimentação aconteceu
        name: {
            type: String,
            required: true
        },

        color: {
            type: String,
            required: true
        },

        supplier: {
            type: String,
            required: true
        }

    }

}, {timestamps: true})

const StockMovement = mongoose.model('StockMovement', stockMovementSchema)

export default StockMovement