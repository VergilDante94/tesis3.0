const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testUsuarioCreation() {
    try {
        const usuarioTest = {
            nombre: "Usuario Prueba",
            email: "test@example.com",
            contrasena: "password123", // Note que aquí usamos 'contrasena' en lugar de 'password'
            tipo: "CLIENTE", // Note que aquí usamos 'tipo' en lugar de 'tipoUsuario'
            updatedAt: new Date(),
            // Los campos opcionales
            direccion: "Dirección de prueba",
            telefono: "1234567890"
        };

        console.log('Intentando crear usuario con:', usuarioTest);

        const usuario = await prisma.usuario.create({
            data: usuarioTest
        });

        console.log('Usuario creado exitosamente:', usuario);

        // Si el usuario es cliente, crear el perfil de cliente
        if (usuario.tipo === 'CLIENTE') {
            const cliente = await prisma.cliente.create({
                data: {
                    usuarioId: usuario.id,
                    direccion: usuarioTest.direccion,
                    telefono: usuarioTest.telefono
                }
            });
            console.log('Perfil de cliente creado:', cliente);
        }

    } catch (error) {
        console.error('Error específico al crear usuario:', error);
    } finally {
        await prisma.$disconnect();
    }
}

testUsuarioCreation();