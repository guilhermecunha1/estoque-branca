import express from 'express'
const router = express.Router()

import {
    getMovements,
    fabricEntry,
    fabricExit
}from '../controllers/stockMovementController.js'

router.get('/', getMovements)
router.post('/entry', fabricEntry)
router.post('/exit', fabricExit)

export default router
