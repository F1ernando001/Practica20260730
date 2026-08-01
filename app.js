const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());


app.get('/usuarios/:id', (req, res) => {
    const { id } = req.params;

    res.json({
        origen: 'req.params',
        mensaje: `Obteniendo información del usuario con ID: ${id}`,
        idRecibido: id

    });
});

app.get('/productos', (req, res) => {
    const { categoria, limite } = req.query;

    res.json({
        origen: 'req.query',
        categoria: categoria || 'todas las categorias',
        limite: parseInt(limite) || 10
    });
});


app.post('/usuarios', (req, res) => {
    const { nombre, email, rol } = req.body;

    if (!nombre || !email) {
        return res. status(400).json({error: 'Nombre y Email son requeridos'});
    }

    res.status(201).json({
        origen: 'req.body',
        mensaje: 'Usuario creado exitosamente',
        usuarioCreado: {
            nombre,
            email,
            rol: rol || 'cliente'
        }
    });
});

app.get('/perfil', (req, res) => {
    const token = req.headers['authorization'];
    const userAgent = req.headers['user-agent'];

    if (!token) {
        return res.status(401).json({error: 'Falta el encabezado "authorization "'});
    }

    res.json({
        origen: 'req.headers',
        mensaje: 'Acceso permitido al perfil',
        tokenRecibido: token,
        navegadorOCliente: userAgent
    });
});

app.listen(PORT, () => {
    console.log(`Servidor Express corriendo en: http://localhost:${PORT}`);
});