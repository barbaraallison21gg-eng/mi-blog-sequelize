const sequelize = require('./db');
const Usuario = require('./models/Usuario');
const Publicacion = require('./models/Publicacion');

// --- PASO 3: Definir la Relación ---
// Un Usuario tiene muchas Publicaciones
Usuario.hasMany(Publicacion, { foreignKey: 'UsuarioId' });
// Una Publicación pertenece a un solo Usuario
Publicacion.belongsTo(Usuario, { foreignKey: 'UsuarioId' });


// --- PASO 4: Script Asíncrono ---
async function main() {
  try {
    // Sincroniza los modelos con la DB (borra y crea tablas con force: true)
    await sequelize.sync({ force: true });
    console.log('✅ Tablas creadas con éxito.');

    // 1. Crear un usuario
    const nuevoUsuario = await Usuario.create({ 
      nombre: 'Carlos', 
      email: 'carlos@example.com' 
    });
    console.log('👤 Usuario creado:', nuevoUsuario.nombre);

    // 2. Crear una publicación asociada
    // Gracias a hasMany, Sequelize nos da el método mágico "createPublicacion"
    await nuevoUsuario.createPublicacion({
      titulo: 'Mi primera publicación',
      contenido: 'Este es el contenido de mi post, creado con Sequelize.'
    });
    console.log('📝 Publicación asociada creada.');

    // 3. Verificar la relación (Carga Ansiosa / Eager Loading)
    const usuarioConPublicaciones = await Usuario.findByPk(nuevoUsuario.id, {
      include: Publicacion // Incluye el array de publicaciones del usuario
    });

    console.log('\n--- RESULTADO FINAL EN JSON ---');
    console.log(JSON.stringify(usuarioConPublicaciones, null, 2));

  } catch (error) {
    console.error('❌ Error en el proceso:', error);
  } finally {
    await sequelize.close(); // Cerramos la conexión al terminar
  }
}

main();