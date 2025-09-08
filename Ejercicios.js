console.log("Estos son los ejercicios de el curso de jonmircha");

/* 1 Programa una función que cuente el número de caracteres de una cadena de texto, pe. miFuncion("Hola Mundo") devolverá 10. */

/* El profe ************************************************************************************************************************/

const cadena = function(nombre) {

  if(!cadena){

    console.warn("Ingresa un texto");

  }else{

    console.log(`La cadena tiene estos caracteres ${nombre.length} `);

  };
};

  cadena("Jose David Barragan Santos");


/* Yo *****************************************************************************************************************************/

  /* 
  const cadena = function(nombre) {

   for(let i = 0; i < nombre.length; i++){

   console.log(nombre[i],i);
   
    };
};
const nombre = "Jose David Barragan Santos";
cadena(nombre.replaceAll(" ",""));




const nombre2 = "Jose David Barragan Santos";

console.log(nombre2.replaceAll(" ","")); */
 

/* 2 Programa una función que te devuelva el texto recortado según el número de caracteres indicados, pe. miFuncion("Hola Mundo", 4) devolverá "Hola". */

/* 
let cadena = function(nombre,caracteres) {

        for(let i = 0 ; i < caracteres ; i++){

            console.log(nombre[i]);

        }
};

let nombre = "Jose David"; 
let caracteres = 4;


cadena(nombre,caracteres);
 */

/*  3 Programa una función que dada una String te devuelva un Array de textos separados por cierto caracter, pe. miFuncion('hola que tal', ' ') devolverá ['hola', 'que', 'tal']. */

/* const letra = "Hola ma mas te";



const cadena = function (letra) { 
  
  Array = [letra];
  console.log(Array);

  for (let i = 0; i < Array.length; i++) {

    console.log(Array[i]);
   
  }
};

cadena(letra.split(' ')); */


/* let alo = "Hola mundo";
let reps = 10;

const lala = function(alo,reps){

  Array = [alo];
  
  for(let i = 0; i < reps; i ++){
    
    console.log(Array);
  };
};

lala(alo,reps); */




/* 1 Programa una función que cuente el número de caracteres de una cadena de texto, pe. miFuncion("Hola Mundo") devolverá 10. */

/* 
let Persona = {

  nombre : "Jose David",
  edad : 23,
  sexo: "Masculino"
};


const cuenta = function (Persona){

  let claves = Object.keys(Persona);

  for(let i = 0 ; i < claves.length ; i ++){

    let clave = claves[i];
    let valor = Persona[clave];

    console.log(clave, ":",valor);

  };

};

cuenta(Persona);

 */


/* 2 Programa una función que te devuelva el texto recortado según el número de caracteres indicados, pe. miFuncion("Hola Mundo", 4) devolverá "Hola". */


/* const letra = {
  DIOS : "Es Amor",
  teAmo : "DIOS",
  c : "Que mas pues",
  e : "Dios es Amor de bueno"

};

let valorNumb = 8;

const fun = function (letra, valorNumb){

  let accs = Object.keys(letra);

  for( let i = 0 ; i < accs.length ; i ++){

    let propiedad = accs[i];
    let valor = letra[propiedad];

     console.log(propiedad ,":", valor); 
   
  };
  for(let i = 0 ; i < valorNumb ; i ++){

    console.log(letra);

  };

};

fun(letra, valorNumb); */






/*  3 Programa una función que dada una String te devuelva un Array de textos separados por cierto caracter, pe. miFuncion('hola que tal', ' ') devolverá ['hola', 'que', 'tal']. */


/* const Person = {

  nombre : "El Jose",
  cc: "1004862883"

};

let separador = " ";

const funs = function (Person,separador) {

  const trray = Object.keys(Person);

  for(let i = 0 ; i < trray.length ; i++){

    let propiedad = trray[i];
    let valor = Person[propiedad];

  
    console.log(propiedad);
    console.log(valor);
    
    Array = [valor.split(" ")];
    console.log(Array);

  };
};
funs(Person,separador); */


















































  