const peliculas = [
    { titulo: "Matrix", genero: "Acción", duracion: 136, vista: false },
    { titulo: "Coco", genero: "Animación", duracion: 105, vista: false },
    { titulo: "Inception", genero: "Acción", duracion: 148, vista: false },
];
console.log("####ETAPA 1####")
peliculas.forEach((p, i) => console.log(`${p.titulo} (${p.genero} ${p.duracion} min)`));

console.log("####ETAPA 2####")
const agregar = (titulo, genero, duracion) => peliculas.push({ titulo, genero, duracion, vista: false });

agregar('Spiderman', 'Accion', 142);
console.log(`Total de peliculas: ${peliculas.length}`);

console.log("####ETAPA 3####")
function marcarVista(titulo) {
    const peli = peliculas.find(p => p.titulo === titulo);
    if (!peli) {

        return (`Pelicula "${titulo}" no encontrada`);

    } else {
        peli.vista = true;
        return (`${titulo} marcada como vista`);
    }
}

console.log(marcarVista("Matrix"));
console.log(marcarVista("Titanic"));


console.log("####ETAPA 4####")
const porGenero = (genero) => {
    const filtradas = peliculas.filter(p => p.genero === genero);
    console.log(`${genero}:`, filtradas.map(p => p.titulo).join(", "));
    return filtradas;
}

porGenero("Animación");
porGenero("Acción");

console.log("####ETAPA 5####")

let recomendar = () => peliculas.filter((p) => !p.vista)

console.log(`Te recomendamos: ${recomendar().map(p => p.titulo).join(", ")}`)


console.log("###ETAPA 6###")

function tiempoTotalVisto() {
    return peliculas.filter((p) => p.vista).reduce((acc, p) => acc + p.duracion, 0);

}
marcarVista("Spiderman");
console.log(`Tiempo total visto: ${tiempoTotalVisto()} minutos`)


console.log("###ETAPA 7###")

