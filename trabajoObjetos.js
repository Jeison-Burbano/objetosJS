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


function concatenar(nombre){
    let nombre= "Jesus"
    let apellido = "Paz"
   
    concat = mensaje+" "+nombre
    console.log(concat)
    return(concat)
}
concatenar("Jeison")
