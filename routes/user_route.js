import express from 'express'

import {
    getAlluser,
    getUserById,
    addUser,
    updateUser,
    deleteUser,


} from '../controller/user.controller.js'

const app = express()
app.use(express.json())

app.get('/user',getAlluser) 
app.get('/getUser/:id', getUserById)
app.post('/addUser', addUser)
app.put('/updateUser/:id', updateUser)
app.delete('/deleteUser/:id', deleteUser)

export default app