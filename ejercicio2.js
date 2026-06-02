
class Contenido{
    constructor(titulo, genero, anio){
        this.titulo= titulo;
        this.genero= genero;
        this.anio= anio;
        this.disponible= true;
    }
    ficha(){
        return `Titulo: ${this.titulo}, Genero: ${this.genero}, año: ${this.anio}`;
    }
    retirar(){
        this.disponible= false;
        return `Se retiro el contenido`;
    }
    estado(){
        if(this.disponible== true){
            return "El contenido esta disponible."
        }else{
            return "El contenido esta retirado."
        }
    }
}

class Pelicula extends Contenido{
    constructor(titulo, genero, anio, duracion){
        super(titulo, genero, anio);
        this.duracion= duracion;
    }
    duracionFormateada(){
        let horas= Math.floor(this.duracion/60);
        let minutos= this.duracion % 60;
        return `${horas}hora(s) ${minutos}minuto(s)`;
    }
    ficha(){
        return `Titulo: ${this.titulo}, Genero: ${this.genero}, año: ${this.anio}, duracion: ${this.duracionFormateada()}`;
    }
}

class Serie extends Contenido{
    constructor(titulo, genero, anio, temporadas){
        super(titulo, genero, anio);
        this.temporadas= temporadas;
        this.episodiosPorTemporada= 0;
    }
    registrarEpisodios(cantidad){
        this.episodiosPorTemporada= cantidad;
    }
    totalEpisodios(){
        return this.temporadas*this.episodiosPorTemporada;
    }
    ficha(){
        return `Titulo: ${this.titulo}, Genero: ${this.genero}, año: ${this.anio}, Temporadas: ${this.temporadas}, Episodios: ${this.totalEpisodios()}`;
    }
}


//1. Creen al menos tres peliculas y tres series.
let pelicula1= new Pelicula("El señor de los anillos", "Aventura", 2001, 180);
let pelicula2= new Pelicula("172 horas", "Suspenso", "2010", 94);
let pelicula3 = new Pelicula("Interestelar", "Ciencia ficción", 2014, 169);
let serie1= new Serie("Los Simpsons", "Comedia", "1989", 37);
let serie2= new Serie("Dexter", "Drama", "2006", 8);
let serie3 = new Serie("Breaking Bad", "Drama", 2008, 5);

serie1.registrarEpisodios(22);
serie2.registrarEpisodios(12);
serie3.registrarEpisodios(13);

//2. Guarden todo en un array llamado catalogo.
let catalogo= [pelicula1, pelicula2, pelicula3, serie1, serie2, serie3];

//3. Recorran el catalogo con un for e impriman la ficha() de cada elemento.
for (let i = 0; i < catalogo.length; i++) {
    console.log(catalogo[i].ficha());
}

//4. Retiren dos contenidos e impriman su estado() para verificar.
console.log(pelicula2.retirar());
console.log(serie3.retirar());
console.log(`${pelicula2.titulo}: ${pelicula2.estado()}`);
console.log(`${serie3.titulo}: ${serie3.estado()}`);

//5. Cuenten cuantos elementos siguen disponibles e impriman el resultado.
let disponibles = 0;

for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].disponible) {
        disponibles++;
    }
}
console.log(`Contenidos disponibles: ${disponibles}`);



