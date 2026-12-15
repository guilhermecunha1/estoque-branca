import mongoose from "mongoose";


const fabricSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    color: {
        type: String,
        required: true,
        trim: true
    },

    supplier:{
        type: String,
        required: true,
        trim: true
    },

    quantity:{
        type: Number,
        required: true,
        trim: true,
        min: 0,
        default: 0
    },

    minimumStock:{
        type: Number,
        default: 25,
        min: 0
    },

    active: {
        type: Boolean,
        default: true
    }
    
},{timestamps: true})

const Fabric = mongoose.model('Fabric', fabricSchema)
export default Fabric

fabricSchema.index(
    {name: 1, color: 1, supplier: 1},
    {unique: true}
    //Indice unico composto, evita erro de duplicidade de produto caso sejam criados ao mesmo tempo
)