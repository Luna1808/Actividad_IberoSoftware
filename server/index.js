const express = require('express')
const cors = require('cors');
const db = require('./db.js');

const app = express();

app.use(cors());
app.use(express.json());

//ruta para obtener todos los empleados
app.get('/empleados', (req, res)=> {
    const sql = 'SELECT * FROM empleados'

    db.query(sql, (err, results) => {
        if(err) {
            return res 
            .status(500)
            .json({error: 'Error al obtener datos del empleado'})
        
        }

        return res.json(results);
    });
});


//ruta para crear un empleado
app.post('/empleados', (req, res) => {
    const {nombre, edad, pais, cargo, anios} = req.body;

    const sql = 'INSERT INTO empleados (nombre, edad, pais, cargo, anios) values (?, ?, ?, ?, ?)';

    db.query(sql, [nombre, edad, pais, cargo, anios], (err,result ) => {
        if(err) {
            return res 
            .status(500)
            .json({error: 'Error al guardar datos del empleado'})
        
        }

        return res.json({
            message: 'Empleado guardado correctamente',
            id: result.insertId,
            nombre,
            edad,
            pais,
            cargo,
            anios
        });
    })
})

//ruta para actulizar
app.put('/empleados/:id', (req, res) => {
    const {id} = req.params;
    const {nombre, edad, pais, cargo, anios}= req.body;

    const sql = 'UPDATE empleados SET nombre =?, edad =?, pais =?, cargo =?, anios =? WHERE id =? ';

   db.query(sql, [nombre, edad, pais, cargo, anios, id], (err) => {
        if(err) {
            return res 
            .status(500)
            .json({error: 'Error al actualizar datos del empleado'})
        
        }

        return res.json({message: 'Empleado actualizado correctamente'});
    });
})

// ruta para eliminar
app.delete('/empleados/:id', (req, res) => {
    const {id} = req.params;

    const sql = 'DELETE FROM empleados WHERE id =? ';

    db.query(sql, [id], (err) => {
        if(err) {
            return res 
            .status(500)
            .json({error: 'Error al eliminar datos del empleado'})
        
        }

        return res.json({message: 'Empleado eliminado correctamente'});
    });
});


app.listen(3001, () => {
    console.log('Servidor del backend corriendo en el puerto 3001');

})
