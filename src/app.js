import express from 'express'
import errorHandler from './middlewares/errorHandler.js'
import fabricRoutes from './routes/fabricRoutes.js'
import stockMovementRoutes from "./routes/stockMovementRoutes.js"


const app = express()   
app.use(express.json())

// Definição de endpoints
app.use('/fabrics', fabricRoutes)
app.use('/stock-movements', stockMovementRoutes)

//Middlewares
app.use(errorHandler)


export default app