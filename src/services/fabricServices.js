import Fabric from '../models/Fabric.js'

async function createFabric(data) {
    const fabric = await Fabric.create(data)

    return fabric
}

async function getAllFabrics() {
    const fabrics = await Fabric.find({active: true})

    return fabrics
}

async function getFabricById(id) {
    
    const fabric = await Fabric.findOne({
        _id: id,
        active: true
    })

    return fabric
}

async function updateFabric(id, data) {
    //Puxa o tecido antigo pelo id que nao muda
    const oldFabric = await Fabric.findOne({
        _id: id,
        active: true
    })

    if(!oldFabric)return null

    //os dados que não sao enviados, sao supridos pelos antigos
    const updatedData = {...oldFabric.toObject(), ...data}
    //Chama a função que verifica se ja existe um tecido igual no banco
    const existsFabric = await findDuplicatedFabric(updatedData, id)
    
    if(existsFabric){
        const error = new Error('Tecido ja registrado, Por favor, verifique os dados enviados')
        error.statusCode = 409
        throw error
    }

    const fabric = await Fabric.findByIdAndUpdate(id, data, {new:true, runValidators: true})

    return fabric
}

async function deleteFabric(id) {
    const fabric = await Fabric.findById(id)

    if(!fabric)return null

    fabric.active = false

    await fabric.save()

    return fabric
}

async function findDuplicatedFabric(data, id=null) {

    const existsFabric = await Fabric.findOne({
        name: data.name,
        color: data.color,
        supplier: data.supplier,
        _id: {$ne: id} //Procure um tecido com id diferente do apresentado
    })
    
    return existsFabric
}

export {
    createFabric,
    getAllFabrics,
    getFabricById,
    updateFabric,
    deleteFabric,
    findDuplicatedFabric,

}