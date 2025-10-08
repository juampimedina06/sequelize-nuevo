const express = require('express');
const { initiDb } = require('./db/index');
const app = express()
const port = 8080;
const User = require('./db/models/user.model')
app.use(express.json())

app.post('/user', async (req, res) => {
    const {nombre, apellido, email} = req.body;
    try {
        const newUser = await User.create({nombre, apellido, email})
        res.status(201).json(newUser)
    } catch (error) {
        res.status(500).send('Ocurrio un error al subir el usuario')
    }
})

app.get('/user', async (req, res) => { 
    // const {nombre} = req.query //!ESTO ES PARA TRAER CON ALGUN PARAMETRO user?name=pedro
    const users = await User.findAll(/* { where: {nombre} } */); 
    res.status(200).json(users)
})

app.get('/user/:userId', (req, res) => { 
    const {userId} = req.params;
    User.findByPk(userId)
    .then((user) =>{
       if(!user) throw new Error('Usuario no encontrado') 
        res.status(200).json(user) 
    }
    ).catch((error) =>{
        res.status(404).send(error.message) 
    })

})

app.put('/user/:userId', async (req, res) => { 
    const {userId} = req.params;
    const {nombre, apellido, email} = req.body;
    try {
    const user = await User.findByPk(userId)
    if(!user) throw new Error('Usuario no encontrado') 
    
    const update = User.update( {nombre, apellido, email},{
      where: {id: userId}
    })

    res.status(201).json(update)
    } catch (error) {
        res.status(error.message === "Usuario no encontrado" ? 404 : 500).send(error.message) 
    }
})

app.delete('/user/:userId', async (req, res) => {
    const {userId} = req.params;
    try {
    const user = await User.findByPk(userId)
    if(!user) throw new Error('Usuario no encontrado') 
    
    await User.destroy({ where: {id: userId} })

    res.status(201).send(`Usuario "${user.nombre}" eliminado con exito`)
    } catch (error) {
        res.status(error.message === "Usuario no encontrado" ? 404 : 500).send(error.message) 
    }
})

app.listen(port, async () => {
    await initiDb();
    console.log(`Escuchando peticiones en el puerto: ${port}!`)
})
