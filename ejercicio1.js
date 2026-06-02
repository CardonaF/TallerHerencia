
class Empleado{
    constructor(nombre, cargo, salario){
        this.nombre= nombre;
        this.cargo= cargo;
        this.salario= salario;
        this.activo= true;
    }
    presentarse(){
        console.log(`El nombre es: ${this.nombre} el cargo es: ${this.cargo}`);
    }
    calcularSalarioAnual(){
        let salarioA= this.salario*12;
        return salarioA
    }
    desactivar(){
        this.activo= false;
        console.log("Ya no esta activo.");
    }
    info(){
        console.log(`Nombre: ${this.nombre}, Cargo: ${this.cargo}, Salario: ${this.salario}, Activo: ${this.activo}`)
    }
}

// let empleado1= new Empleado("Andres", "Junior", 4000000);
// let empleado2= new Empleado("Sara", "Junior", 5000000);
// let empleado3= new Empleado("Carlos", "Junior", 5000000);

// console.log(empleado1.presentarse());
// console.log(empleado1.calcularSalarioAnual());
// console.log(empleado1.info());

// console.log(empleado2.presentarse());
// console.log(empleado2.calcularSalarioAnual());
// console.log(empleado2.desactivar())
// console.log(empleado2.info());

// console.log(empleado3.presentarse());
// console.log(empleado3.calcularSalarioAnual());
// console.log(empleado3.info());


class Lider extends Empleado{
    constructor(nombre, salario, equipo){
        super(nombre, "Lider de equipo", salario)
        this.equipo= equipo;
    }
    presentarEquipo(){
        return `Equipo formado por: ${this.equipo.join(", ")}`;
    }
    agregarMiembro(nombre){
        this.equipo.push(nombre);
        return `El nuevo integrante se ha agregado: ${nombre}`;
    }
    info() {
        return `Nombre: ${this.nombre}, Cargo: ${this.cargo}, Salario: ${this.salario}, Activo: ${this.activo}, Miembros del equipo: ${this.equipo.length}`;
    }
}

// let lider1= new Lider("Marco", 9000000, ["Andres", "Roberto", "Tatiana"]);
// let lider2= new Lider("Marta", 10000000, ["Camila", "Martin", "Pepe"]);

// console.log(lider1.calcularSalarioAnual());
// console.log(lider1.agregarMiembro("Felipe"));
// console.log(lider1.presentarEquipo());
// console.log(lider1.info());

// console.log(lider2.calcularSalarioAnual());
// console.log(lider2.desactivar());
// console.log(lider2.presentarEquipo());
// console.log(lider2.info());



//ESCENARIO COMPLETO

// 1. Creen cuatro empleados regulares y dos lideres.
let empleado1= new Empleado("Jesus", "Desarrollador", 5500000);
let empleado2= new Empleado("Jose", "Desarrollador", 5500000);
let empleado3= new Empleado("Maria", "Desarrollador", 5500000);
let empleado4= new Empleado("Celeste", "Desarrollador", 5500000);
let lider1= new Lider("Enrique", 8500000, ["Jesus", "Celeste"]);
let lider2= new Lider("Sofia", 8500000, ["Jose", "Maria"]);

// 2. Calculen el costo total mensual de nomina sumando el salario de todos.

let contratados= [empleado1, empleado2, empleado3, lider1, lider2];

let costoNominaTotalMensual= 0;

for(let persona of contratados){
    costoNominaTotalMensual+= persona.salario;
}
console.log(`El costo total mensual de la nomina de todos es: `, costoNominaTotalMensual);

// 3. Impriman el costo anual total.

let costoAnualTotal= costoNominaTotalMensual * 12;

console.log(`El costo total anual de la nomina de todos es: `, costoAnualTotal);

// 4. Desactiven un empleado e impriman su info() para verificar.

contratados[2].desactivar();
contratados[2].info();

// 5. Impriman info() y presentarEquipo() de cada lider.

console.log(lider1.info());
console.log(lider1.presentarEquipo());

console.log(lider2.info());
console.log(lider2.presentarEquipo());