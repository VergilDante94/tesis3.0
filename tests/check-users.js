const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkUsers() {
    try {
        console.log('Consultando usuarios en la base de datos...');
        
        const usuarios = await prisma.usuario.findMany();
        
        console.log('Usuarios encontrados:', usuarios.length);
        
        if (usuarios.length === 0) {
            console.log('\n⚠️  No se encontraron usuarios en la base de datos.');
        } else {
            console.log('\n═══════════════════════════════════════════════════════════');
            console.log('📋 LISTA DE USUARIOS REGISTRADOS');
            console.log('═══════════════════════════════════════════════════════════\n');
            
            usuarios.forEach((usuario, index) => {
                console.log(`${index + 1}. ID: ${usuario.id}`);
                console.log(`   📧 Email: ${usuario.email}`);
                console.log(`   👤 Nombre: ${usuario.nombre}`);
                console.log(`   🔑 Tipo: ${usuario.tipo}`);
                console.log(`   🔒 Contraseña (hash): ${usuario.contrasena.substring(0, 20)}...`);
                console.log(`   ✅ Activo: ${usuario.activo ? 'Sí' : 'No'}`);
                if (usuario.direccion) console.log(`   📍 Dirección: ${usuario.direccion}`);
                if (usuario.telefono) console.log(`   📞 Teléfono: ${usuario.telefono}`);
                console.log('');
            });
            
            console.log('═══════════════════════════════════════════════════════════');
            console.log(`Total: ${usuarios.length} usuario(s) encontrado(s)`);
            console.log('═══════════════════════════════════════════════════════════\n');
        }
        
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await prisma.$disconnect();
    }
}

checkUsers(); 