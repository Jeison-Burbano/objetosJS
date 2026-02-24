persona1={
    nombre:"Stiven",
    edad1:22,
    ciudad:"bogota"
}

 function mostrarpersona1(persona1){
    console.log(`El usuario ${persona1.nombre}
        tiene ${persona1.edad1} años y vive en la ciudad de ${persona1.ciudad}`)
    }
    mostrarpersona1(persona1)


//la diferencia que entre let, var, const: es que las mas modernas y que se usa en proyectos modernos son el let y el const ademas de que tiene alcance de bloque
//  y por el contrario var va a ignorar el bloque yse va a volver global 

//el dato "edad" es una variable y por ejemplo "22" es un dato de tipo numero


//una variable es un espacio para guardar un dato es como una caja donde se almacena un dato que necesitemos


// 2.    
  function suma(n1, n2){
    let res = 0
    res = n1 + n2
    console.log(res)
    return(res)
}
suma(7,9) 

//una funcion es un bloque de codigo reutilizable que realiza una tarea especifica

// el return sirve para devolver la informacion y reutilizarla en el console.log

//si una funcion no tiene un return no podra devolver el resultado y por ende devolvera al mensaje un undefined


3//


function nameapellido(nombre, apellido){
    let  concat = `su nombre completo es : ${apellido} ${nombre}`
   
    console.log(concat)
    return(concat)
}
nameapellido("Jeison", "Burbano")

//los parametros son las variables que se le pasan a una funcion

//los argumentos son los datos reales que le pasan a la funcion cuando se la llama

//la diferencia los paramtros son variables locales para declarar la funcion y los argumentos son los valores reales 


4//

persona={
    nombre:"Jeison",
    edad:22,
    profesion:"Desarrollador",
    telefono: 3189249223,
}

console.log(persona.nombre)
console.log(persona.edad)
console.log(persona.profesion)

// un objeto es una estructura que permite agrupar datos relacionados

//una propiedad es una clave y valor que pertenece a un objeto es como asignar un valor a una clave

//se puede acceder usando la notacion de punto (.) o de corchetes {}


5//
persona={
    nombre:"Jeison",
    edad:22,
    profesion:"Desarrollador",
    telefono: 3189249223,
}

console.log(persona.nombre)
console.log(persona.edad)
console.log(persona.profesion)
console.log(persona.telefono)

// una propiedad se asigna un nuevo dato al objeto y luego se lo llama con el punto o corchete

//si se puede solo que en la variable const al ser una constante y la variable no se puede dirigir a otro objeto pero su valor si puede cambiar 




7//
person={
    nombre:"Jeison",
    edad:22,
    profesion:"Desarrollador",
    telefono: 3189249223,
}
function mostrarperson({nombre, profesion}){
    return ` persona: ${nombre}, profesion: ${profesion}`;
};

console.log(mostrarperson(person));

//se envia el objeto completo por que queremos que la funcion reciba toda la informacion y destructure lo que necesita

//la ventaja es que se encapsula toda la informacion relevante en un solo parametro 


8//

let estudiante={
    nombre: "juan",
    
    notas:{
        ingles: 8,
        matematicas:7,
    }
}
let {nombre, notas }= estudiante
console.log(nombre)
console.log(notas.matematicas)
console.log(notas.ingles)

//se accede con la notacion de punto ejemplo (notas.matematicas)que esta dentro de el objeto estudiante

9//

let carro = {
    marca:"toyota",
    modelo:2019,


    propietario:{
        nombre: "jeison",
        edad: 33
    } 
}

let {marca, modelo, propietario }= carro
console.log(propietario.nombre)
console.log(propietario.edad)
carro.propietario["edad"] = 25

10//
function mostrarcarro({marca, propietario}){
    return ` marca: ${marca}, propietario: ${propietario.nombre}`;
};

console.log(mostrarcarro(carro));


//si la propiedad no existe JS lanza un "undefined" 

//por que se puede mostrar error en la informacion o podemos obtener un undefined 

11//
let usuario ={
    nombre: "pedro",
    edad: 24 
}
console.log("usuario original:", usuario)
usuario.nombre = "manuel"
usuario.edad = 38

function mostrarUsuario(obj) {
    if (!obj.nombre || !obj.edad) {
        console.log("Datos incompletos")
        return
    }

    console.log("Nombre:", obj.nombre)
    console.log("Edad:", obj.edad)
    console.log("Email:", obj.email ?? "No tiene email")
}
mostrarUsuario(usuario)

//la propiedad se puede modificar "usuario.nombre = "manuel" con el objeto y nombre y la modificacion

//caundo se modifca el objeto directamente se cambian sus propiedades y el objeto sigue siendo el mismo en la memoria 
//por el contario cuando se copia se crea un objeto nuevo e independiente en la memoria con los mismos valores



12//

let persona={
    nombre6: "israel",
    profesion: "chef"
}
console.log(persona.nombre6)
console.log(persona.profesion)

//destructuracion es sacar datos individuales o aquella informacion que necesitemos de un objeto

//es mucho mas facil entender el codigo ya que pasa mas limpio y es mas facil acceder a la informacion que necesitamos

13//

let vehiculo={
    marcac: "audi",
    modeloc: "2026",
}
console.log(vehiculo.marcac)
console.log(vehiculo.modeloc)

//si el nombre no coincide simplemente no va a tomar los datos del objeto y va a mostrar error

//si es obligatorio para que toda la informacion coincida 

14//

let propietariot={
    nombret:"isael",
    edad: 29, 
}

let {nombret,edad}=propietariot
console.log(nombret)
console.log(edad)


//se usan para destructurar un objeto que esta dentro de otro objeto

//el anidamiento significa destructurar un objeto que esta dentro de otro o un arreglo dentro de otro 
// y se quiere extraer algun objeto que esta dentro de ese objeto interno

15//
function mostrarPersona({ nombre, edad }) {
    console.log("Nombre:", nombre)
    console.log("Edad:", edad)
}
console.log(mostrarPersona(propietariot))


//significa extraer directametne de un objeto en los parametros de una funcion

//la destructuracion permite escribit codigo mas limpio claro y orgnaizado ademas de facil de entender 


16//

let propietariok={
    nombrek: "jose",
    edad: 42,
}

function mostrarPropietario({ nombrek, edad }) {
    return `nombre: ${nombrek}, edad: ${edad}`
}
let resulado =
mostrarPropietario(propietariok)
console.log(resulado)

//no se usa punto en el return por que las variables se vuelven independientes dentro de la funcion

//si no tiene el retunr automaticamente devuelve undefined como respuesta 

17//

let personak={
    nombrej:"oscar",
    edad: 23,
}

let {nombrej:nombreCompleto, edad:anios}=personak
console.log(nombreCompleto)
console.log(22)

//el renombramiento es cuando modificamos el nombre a una propiedad al momento de destructurar un objeto

//es util cambiar el nombre cuando se quiere el nombre sea mas especifico o se haya cometido un error

18//

