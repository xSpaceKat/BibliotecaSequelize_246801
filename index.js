// Importamos
import { Sequelize, DataTypes } from "sequelize";
import autorModel from "./models/Autor.js";
import editorialModel from "./models/Editorial.js";
import libroModel from "./models/Libro.js";

// Conectamos
const sequelize = new Sequelize("biblioteca", "root", "1512", {
  host: "localhost",
  dialect: "mysql", //sql server, postgres, sqlite
});

// Inicializamos nuestros modelos
const Autor = autorModel(sequelize, DataTypes);
const Editorial = editorialModel(sequelize, DataTypes);
const Libro = libroModel(sequelize, DataTypes);

// Relaciones
Autor.associate({ Libro });
Editorial.associate({ Libro });
Libro.associate({ Autor, Editorial });

// Sincronización
// Mejor utilizar el alter
async function main() {
  await sequelize.sync({ force: true }); // el force elimina y crea las tablas de nuevo

  const autor = await Autor.create({ nombre: "Prueba", nacionalidad: "Mexicana" });
  const autor2 = await Autor.create({ nombre: "Gabriel", nacionalidad: "Mexicana" });
  const autor3 = await Autor.create({ nombre: "Sombra", nacionalidad: "Mexicana" });

  const editorial = await Editorial.create({ nombre: "Editorial prueba", pais: "México" });

  const libro = await Libro.create({ 
    titulo: "Prueba titulo", 
    anioPublicacion: 2025,
    autorId: autor.id, 
    editorialId: editorial.id 
}); 

    console.log("Libro creado: ", libro.toJSON());

    const libros = await Libro.findAll({ 
        include: ["autor", "editorial"]
     });
    
    console.log("Listado de Libros: ", JSON.stringify(libros, null, 2));

    // const libro = await Libro.findByPk(1);
    await libro.update({ titulo: "Corrección de título" });

    // await libro.destroy();
}

main().catch((err) => {
  console.error("Error en la ejecución:", err);
});

