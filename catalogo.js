const peliculas = [
    { titulo: "Matrix", genero: "Acción", duracion: 136, vista: false },
    { titulo: "Coco", genero: "Animación", duracion: 105, vista: false },
    { titulo: "Inception", genero: "Acción", duracion: 148, vista: false },
];

peliculas.forEach((p, i) => console.log(`${p.titulo} (${p.genero} ${p.duracion} min)`));

const agregar = (titulo, genero, duracion) => peliculas.push({ titulo, genero, duracion, vista: false });

agregar('Spiderman', 'Accion', 142);
console.log(`Total de peliculas: ${peliculas.length}`);

function marcarVista(titulo) {
    const peli = peliculas.find(p => p.titulo === titulo);
    if (!peli) {

        console.log(`Pelicula ${titulo} no encontrada`);

    } else {
        peli.vista = true;
        console.log(`Pelicula ${titulo} marcada como vista`);
    }
}

marcarVista("Matrix");
marcarVista("Titanic");

