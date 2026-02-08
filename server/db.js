const mysql = require('mysql2')
require('dotenv').config()


const connetion = mysql.createConnection({

    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

connetion.connect((err) => {
    if(err) {
        console.log('erro al conectar la base de datos', err)
    }

    console.log('Conexion exitosa ........')
})

module.exports = connetion;