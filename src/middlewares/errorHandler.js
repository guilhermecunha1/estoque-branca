import {z} from "zod"

function erroHandler(err, req, res, next){

    console.log(err)

    if(err.statusCode) {
        return res.status(err.statusCode).json({
            message: err.message
        })
    }

    if(err.name === 'CastError'){
        return res.status(400).json({
            message: 'ID invalido.'
        })
    }

    if(err.name === 'ValidationError'){
        return res.status(400).json({
            message: 'Dados inválidos.'
        })
    }

    if(err instanceof z.ZodError){
        return res.status(400).json({
            message: 'Dados inválidos.',
            errors: err.issues 
        })
    }


    return res.status(500).json({
        message: 'Erro interno dos servidor'
    })
}

export default erroHandler