const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fixUserId() {
    try {
        // Primero verificamos si existe el usuario con ID 7
        const user = await prisma.usuario.findUnique({
            where: { id: 7 }
        });

        if (!user) {
            console.log('❌ No se encontró ningún usuario con ID 7');
            return;
        }

        // Verificamos que el ID 1 no esté en uso
        const existingUserWithId1 = await prisma.usuario.findUnique({
            where: { id: 1 }
        });

        if (existingUserWithId1) {
            console.log('❌ Ya existe un usuario con ID 1');
            return;
        }

        // Actualizamos el ID del usuario
        const updatedUser = await prisma.$executeRaw`UPDATE Usuario SET id = 1 WHERE id = 7`;

        console.log('✅ ID de usuario actualizado correctamente');
        console.log('Usuario actualizado:', {
            registrosActualizados: updatedUser
        });

    } catch (error) {
        console.error('❌ Error al actualizar el ID del usuario:', error);
    } finally {
        await prisma.$disconnect();
    }
}

// Ejecutar la función
fixUserId();