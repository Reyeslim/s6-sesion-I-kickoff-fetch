// Ejercicio 1
const btnPromesa1 = document.getElementById("btnPromesa1")
const loadingPromesa1 = document.getElementById("loadingPromesa1")
const resultPromesa1 = document.getElementById("resultPromesa1")

// Ejercicio 2
const btnThen = document.getElementById("btnThen")
const loadingThen = document.getElementById("loadingThen")
const resultThen = document.getElementById("resultThen")

// Ejercicio 3
const btnAsync = document.getElementById("btnAsync")
const loadingAsync = document.getElementById("loadingAsync")
const resultAsync = document.getElementById("resultAsync")

// Ejercicio 4
const btnDogThen = document.getElementById("btnDogThen")
const loadingDogThen = document.getElementById("loadingDogThen")
const resultDogThen = document.getElementById("resultDogThen")

const btnDogAsync = document.getElementById("btnDogAsync")
const loadingDogAsync = document.getElementById("loadingDogAsync")
const resultDogAsync = document.getElementById("resultDogAsync")

// Ejercicio 5
const btnAdvice = document.getElementById("btnAdvice")
const loadingAdvice = document.getElementById("loadingAdvice")
const resultAdvice = document.getElementById("resultAdvice")

// Ejercicio 6
const btnJoke = document.getElementById("btnJoke")
const loadingJoke = document.getElementById("loadingJoke")
const resultJoke = document.getElementById("resultJoke")

// Ejercicio 7
const btnSecuencial = document.getElementById("btnSecuencial")
const loadingSecuencial = document.getElementById("loadingSecuencial")
const resultSecuencial = document.getElementById("resultSecuencial")

// Ejercicio 8
const btnParalelo = document.getElementById("btnParalelo")
const loadingParalelo = document.getElementById("loadingParalelo")
const resultParalelo = document.getElementById("resultParalelo")

// Ejercicio 9
const btnError = document.getElementById("btnError")
const loadingError = document.getElementById("loadingError")
const resultError = document.getElementById("resultError")

// Ejercicio 10
const btnRace = document.getElementById("btnRace")
const loadingRace = document.getElementById("loadingRace")
const resultRace = document.getElementById("resultRace")

// EJERCICIO 1: CREAR PROMESA BÁSICA
/**
 * Crear una promesa que se resuelve después de 2 segundos
 * - Usar new Promise(resolve, reject)
 * - Usar setTimeout para simular operación asíncrona
 * - Mostrar el mensaje en resultPromesa1
 */

// EJERCICIO 2: FETCH CON .then()
/**
 * Obtener post de JSONPlaceholder usando .then() y .catch()
 * API: https://jsonplaceholder.typicode.com/posts/1
 * - Usar fetch() que retorna una promesa
 * - Encadenar .then() para response.json()
 * - Encadenar otro .then() para mostrar datos
 * - Usar .catch() para errores
 */

//  EJERCICIO 3: FETCH CON async/await
/**
 * Obtener usuario de Random User usando async/await
 * API: https://randomuser.me/api/
 * - Función debe ser async
 * - Usar await para fetch
 * - Usar await para .json()
 * - try/catch para errores
 */

//  EJERCICIO 4: COMPARACIÓN DIRECTA
/**
 * Dog CEO API con .then()
 * API: https://dog.ceo/api/breeds/image/random
 */

/**
 * Dog CEO API con async/await
 * Misma API, diferente sintaxis
 */

//  EJERCICIO 5: ADVICE SLIP
/**
 * Obtener consejo aleatorio
 * API: https://api.adviceslip.com/advice
 * Usar async/await
 */

//  EJERCICIO 6: JOKE API
/**
 * Obtener chiste de programación
 * API: https://v2.jokeapi.dev/joke/Programming?type=single
 * Usar .then()
 */

//  EJERCICIO 7: PROMESAS SECUENCIALES
/**
 * Obtener usuario Y luego post (una después de otra)
 * - Primero: https://jsonplaceholder.typicode.com/users/1
 * - Segundo: https://jsonplaceholder.typicode.com/posts/1
 * Mostrar ambos resultados
 */

//  EJERCICIO 8: PROMISE.ALL
/**
 * Obtener post Y usuario AL MISMO TIEMPO
 * Usar Promise.all([promesa1, promesa2])
 * - https://jsonplaceholder.typicode.com/posts/1
 * - https://jsonplaceholder.typicode.com/users/1
 */

//  EJERCICIO 9: MANEJO DE ERRORES
/**
 * Intentar obtener recurso que NO existe
 * API: https://jsonplaceholder.typicode.com/posts/999999
 * Manejar el error 404
 */

//  EJERCICIO 10: PROMISE.RACE
/**
 * Lanzar 3 peticiones, mostrar solo la más rápida
 * Usar Promise.race([p1, p2, p3])
 */
