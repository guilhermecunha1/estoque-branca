import {z} from 'zod'
import mongoose, { mongo } from 'mongoose'

const stockMovementSchema = z.strictObject({

    fabric: z.string().refine(
        (id) => mongoose.isValidObjectId(id), //Verifica o ID do produto movimentado
        'ID de tecido inválido.'
    ),

    type: z.enum(['entry', 'exit']),

    quantity: z.number()
    .min(1, 'Envie um numero valido, por favor.')



})

export default stockMovementSchema  