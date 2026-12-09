import {z} from 'zod'

function capitalize(text) {
    return text.charAt(0).toLocaleUpperCase('pt-BR') +
           text.slice(1).toLocaleLowerCase('pt-BR')
}

const fabricSchema = z.strictObject({

    name: z.string()
    .trim()
    .min(1, 'Preencha o campo "Nome"')
    .transform(capitalize),

    color: z.string()
    .trim()
    .min(1, 'Preencha o campo "cor"')
    .transform(capitalize),

    supplier: z.string()
    .trim()
    .min(1, 'Preencha o campo "fornecedor"')
    .transform(capitalize),
    
    quantity: z.number()
    .min(0, 'Envie um valor positivo para prosseguir.'),

    minimumStock: z.number()
    .min(0)
    .default(25)

})

export default fabricSchema
//Cria o Schema para a edição usando o mesmo que cria, porém deixando opcional e omitindo a quantidade 
export const updateFabricSchema = fabricSchema
    .omit({quantity: true})
    .partial()