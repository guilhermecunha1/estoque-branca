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

    minimumStock: z.number()
    .min(0)
    .default(25)

})

export default fabricSchema
//Cria a validação de update do produto
export const updateFabricSchema = fabricSchema.partial()
   .refine(
        data => Object.keys(data).length > 0,
        'Envie pelo menos um campo para atualizar.'
    ) //Não permite envio de arrays vazios 