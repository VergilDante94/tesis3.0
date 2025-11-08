const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function verificarUsuarios() {
    try {
        // Obtener todos los usuarios
        const usuarios = await prisma.usuario.findMany({
            include: {
                cliente: true,
                trabajador: true
            }
        });

        console.log('\n=== Usuarios en el sistema ===');
        usuarios.forEach(usuario => {
            console.log(`\nID: ${usuario.id}`);
            console.log(`Nombre: ${usuario.nombre}`);
            console.log(`Email: ${usuario.email}`);
            console.log(`Tipo: ${usuario.tipo}`);
            console.log(`Activo: ${usuario.activo}`);
            if (usuario.cliente) {
                console.log('Perfil Cliente:', usuario.cliente);
            }
            if (usuario.trabajador) {
                console.log('Perfil Trabajador:', usuario.trabajador);
            }
            console.log('------------------------');
        });

    } catch (error) {
        console.error('Error al verificar usuarios:', error);
    } finally {
        await prisma.$disconnect();
    }
}

verificarUsuarios();