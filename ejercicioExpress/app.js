const express = require("express");

//creamos applicación con express
const app = express();

//middleware analiza el JSON de las solicitudes
app.use(express.json());

//Rutas
// Endpoint principal
app.get("/", (req, res) =>{
    res.send("default")
})

app.get("/about", (req, res) =>{
    res.send("Acerca de mi: Nombre del Alumno")
})

app.get("/info", (req, res) =>{
    const dataUser ={
        nombre: "Sergio",
        edad: 24,
        curso: "Nodejs"
    }

    res.send(JSON.stringify({
        status: "Success",
        data: dataUser.nombre,
    }))
})

app.get("/hora", (req, res) => {
    const ahora = new Date().toISOString();
    res.send(`Hora actual: ${ahora} `)
})

//Puerto de mi server
const PORT = 3000;

// Donde lanzo el server
app.listen(PORT, ()=>{
    console.log(`servidor corriendo en http://localhost:${PORT}`)
})
