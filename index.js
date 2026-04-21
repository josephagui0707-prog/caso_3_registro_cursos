const express = require('express');
const app = express();
const puerto = 3000;

// Datos del curso
const curso = {
    nombre: "Programación Web",
    duracion: "4 meses",
    instructor: "Carlos Mendoza",
    estado: "Disponible"
};

app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Registro de Cursos</title>
            <style>
                body {
                    font-family: Verdana, sans-serif;
                    background-color: #f7f9fc;
                    margin: 0;
                    padding: 0;
                }

                .encabezado {
                    background-color: #34495e;
                    color: white;
                    text-align: center;
                    padding: 25px;
                }

                .contenido {
                    width: 60%;
                    margin: 30px auto;
                    background-color: white;
                    border: 1px solid #dcdcdc;
                    border-radius: 8px;
                    overflow: hidden;
                    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
                }

                .titulo {
                    background-color: #2980b9;
                    color: white;
                    padding: 15px;
                    font-size: 20px;
                    text-align: center;
                }

                .fila {
                    padding: 18px 25px;
                    border-bottom: 1px solid #eeeeee;
                    font-size: 17px;
                }

                .fila:last-child {
                    border-bottom: none;
                }

                .label {
                    font-weight: bold;
                    color: #2c3e50;
                    display: inline-block;
                    width: 160px;
                }

                .valor {
                    color: #555;
                }

                .mensaje {
                    text-align: center;
                    color: #27ae60;
                    font-size: 18px;
                    margin: 20px 0;
                    font-weight: bold;
                }
            </style>
        </head>
        <body>

            <div class="encabezado">
                <h1>Sistema de Registro de Cursos</h1>
            </div>

            <div class="mensaje">
                Funcionando Correctamente
            </div>

            <div class="contenido">
                <div class="titulo">Información del Curso</div>

                <div class="fila">
                    <span class="label">Nombre del curso:</span>
                    <span class="valor">${curso.nombre}</span>
                </div>

                <div class="fila">
                    <span class="label">Duración:</span>
                    <span class="valor">${curso.duracion}</span>
                </div>

                <div class="fila">
                    <span class="label">Instructor:</span>
                    <span class="valor">${curso.instructor}</span>
                </div>

                <div class="fila">
                    <span class="label">Estado:</span>
                    <span class="valor">${curso.estado}</span>
                </div>
            </div>

        </body>
        </html>
    `);
});

app.listen(puerto, () => {
    console.log(`Servidor ejecutándose en http://localhost:${puerto}`);
});