import {z} from "zod"

function erroHandler(err, req, res, next){

    if(err.type === 'entity.parse.failed'){
        return res.status(400).json({
            message: 'JSON malformado. Verifique o formato enviado e tente novamente.'
        })
    }

    if(err.code === 11000){
        return res.status(409).json({
            message: 'Ja existe um tecido com estes mesmos dados'
        })
    }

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