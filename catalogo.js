const peliculas = [
    { titulo: "Matrix", genero: "Acción", duracion: 136, vista: false },
    { titulo: "Coco", genero: "Animación", duracion: 105, vista: false },
    { titulo: "Inception", genero: "Acción", duracion: 148, vista: false },
];
console.log("####ETAPA 1####")
peliculas.forEach((p, i) => console.log(`${p.titulo} (${p.genero} ${p.duracion} min)`));

console.log("####ETAPA 2####")
const agregar = (titulo, genero, duracion, vista = false) => peliculas.push({ titulo, genero, duracion, vista });

agregar('Spiderman', 'Acción', 142);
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

let peliculasSinVer = () => peliculas.filter((p) => !p.vista)
let recomendar = () => peliculasSinVer().map((p) => p.titulo);

console.log(`Te recomendamos: ${recomendar().join(", ")}`)


console.log("###ETAPA 6###")

function tiempoTotalVisto() {
    return peliculas.filter((p) => p.vista).reduce((acc, p) => acc + p.duracion, 0);

}
marcarVista("Spiderman");
console.log(`Tiempo total visto: ${tiempoTotalVisto()} minutos`)

const iniciarMenu = () => {
    console.log("###ETAPA FINAL###")

    const pedirSeleccion = (mensaje, items, formatear) => {
        let msg = mensaje;
        while (true) {
            let opciones = items.map((item, idx) => `${idx + 1}. ${formatear(item)}`).join("\n");
            let entrada = prompt(`${msg} (Enter para volver):\n${opciones}`);
            if (entrada === null || entrada.trim() === "") return null;
            let indice = Number(entrada) - 1;
            if (isNaN(entrada) || indice < 0 || indice >= items.length) {
                msg = "Selección inválida. Reintente";
                continue;
            }
            return items[indice];
        }
    };
    let opcion;

    do {
        opcion = Number(prompt(`Selecciona una opción:
     1) Agregar Película
     2) Ver Películas
     3) Marcar como vista 
     4) Ver por género 
     5) Recomendar 
     6) Tiempo visto 
     7) Salir
    `));

        switch (opcion) {
            case 1:
                const titulo = prompt("Ingrese el titulo de la pelicula");
                if (titulo.trim() === "") {
                    console.log("El titulo no puede estar vacio");
                    break;
                }
                const genero = prompt("Ingrese el genero de la pelicula, primera letra mayuscula, con tilde según corresponda ");
                if (genero.trim() === "") {
                    console.log("El genero no puede estar vacio");
                    break;
                }
                const duracion = Number(prompt("Ingrese la duracion de la pelicula"));
                if (isNaN(duracion)) {
                    console.log("La duracion debe ser un numero positivo");
                    break;
                }

                agregar(titulo, genero, duracion);
                break;


            case 2:
                console.log("### Peliculas ###")

                peliculas.forEach((p, i) => console.log(`${p.titulo} (${p.genero} ${p.duracion} min), ${p.vista ? "✅" : "❌"}`));
                break;


            case 3:
                let peliElegida = pedirSeleccion("Marcar como vista, seleccione una película", peliculas, p => p.titulo);
                if (peliElegida !== null) {
                    console.log(marcarVista(peliElegida.titulo));
                }
                break;
            case 4:
                let listaActualizada = [...new Set(peliculas.map(p => p.genero))];
                let generoElegido = pedirSeleccion("Seleccione un género a filtrar", listaActualizada, g => g);
                if (generoElegido !== null) {
                    porGenero(generoElegido);
                }
                break;
            case 5:
                console.log(`Te falta por ver: ${recomendar().join(", ")}`)
                break;
            case 6:
                console.log(`Llevas visto: ${tiempoTotalVisto()} minutos`)
                break;
            case 7:
                console.log("Menú cerrado, Recargue la pagina para abrilo nuevamente. Buen Maratón!!!");
                break;
            default:
                console.log("Opción inválida");
                break;
        }

    } while (opcion !== 7);
};

setTimeout(iniciarMenu, 200);