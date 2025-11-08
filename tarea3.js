// 1. Función Básica — Cálculo de impuestos

function calcularTotalCompra(precios = [], tasaIVA = 0.12) {
  // Calcula subtotal (suma), el IVA y el total
    const subtotal = precios.reduce((acc, p) => acc + Number(p || 0), 0);
    const iva = subtotal * tasaIVA;
    const total = subtotal + iva;

  // Retorna un objeto con los valores
    return {
    subtotal: Number(subtotal.toFixed(2)),
    iva: Number(iva.toFixed(2)),
    total: Number(total.toFixed(2)),
    };
}

// Ejemplo de uso
const resultado = calcularTotalCompra([100, 225, 38]);
console.log(resultado); 



//*******************************************************
//2. Funcion Anonima

// Esta función recibe un array de distancias en metros
const convertirDistancias = function(distanciasMetros) {
    console.log("\n*** Conversión de Unidades (metros → kilómetros) ***");
    // Muestra el array original (en metros)
    console.log("Distancias en metros:", distanciasMetros.join(", "));
    // Usamos .map() para recorrer cada valor y convertirlo a kilómetros
    const distanciasKm = distanciasMetros.map(metros => metros / 1000);
    // Muestra el resultado en kilómetros
    console.log("Distancias en kilómetros:", distanciasKm.join(", "));
    return distanciasKm;
};

// Ejemplo de uso
const misDistancias = [1000, 2500, 500, 7890];
convertirDistancias(misDistancias);



//*******************************************************
// 3. Función Flecha — Cálculo de descuentos

const precioFinal = (precio, descuento = 0.15) => {
    if (precio > 1000) {// Si el precio es mayor a Q1000, usamos 20% de descuento (0.20)
        descuento = 0.20;
    }
    const montoDescuento = precio * descuento; // Calcula el monto de descuento
    
    // Calcula el precio final restando el descuento
    const total = precio - montoDescuento;
    console.log(`Precio original: Q${precio.toFixed(2)}`);
    console.log(`Descuento aplicado: ${(descuento * 100)}%`);
    console.log(`Precio final: Q${total.toFixed(2)}`);
    return total; // Devuelve el precio final
};

// Ejemplos de uso
console.log("\n*** Cálculo de Descuentos ***");
precioFinal(800);
precioFinal(1200);


//*******************************************************
// 4. Parametros Predeterminados — Generación de Mensajes
// Esta función envía un correo con destinatario y mensaje opcionales
// - Si no se indica destinatario, se usa "soporte@empresa.com"
// - Si no se indica mensaje, se usa "Consulta general"
function enviarCorreo(destinatario = "soporte@empresa.com", mensaje = "Consulta general") {
    console.log("\n***Simulando envío de correo***");
    console.log(`Para: ${destinatario}`);
    console.log(`Mensaje: "${mensaje}"`);
    console.log("Correo enviado con éxito.\n");
}
// Ejemplos de uso 
enviarCorreo();
enviarCorreo("cliente@ejemplo.com");
enviarCorreo("gerente@negocio.com", "Solicitud de reunión para el lunes.");



//********************************************************
// 5. Parametros Rest — Procesamiento de valores variables

//Calcula el promedio de una cantidad variable de números y valida que todos sean números y devuelve el promedio con 2 decimales.
function calcularPromedio(...valores) {
    // Verificamos que se hayan pasado valores y que todos sean numeros
    if (valores.length === 0) {
        console.log("No se proporcionaron valores para calcular el promedio.");
        return 0;
    }
    for (let valor of valores) {
        if (typeof valor !== 'number' || Number.isNaN(valor)) {
            console.log(`El valor "${valor}" no es un número válido.`);
            return null; // Retornamos null si hay un valor inválido
        }
    }
    const suma = valores.reduce((acum, num) => acum + num, 0); //suma de todos los valores
    const promedio = suma / valores.length; // Calcula el promedio
    const promedioRedondeado = parseFloat(promedio.toFixed(2)); // Redondea a 2 decimales
    console.log(`Valores recibidos: ${valores.join(', ')}`);
    console.log(`Promedio calculado: ${promedioRedondeado}`);
        return promedioRedondeado;
}
// Ejemplos de uso
console.log("\n*** 5. Parámetros Rest — Promedio ***");        
calcularPromedio(5.589, 4.534, 10);          
calcularPromedio();                      
calcularPromedio(10, "hola", 20);        



//********************************************************
// 6. Callbacks — Ejecución condicional de funciones
// Recibe un monto y una función (callback) que define el porcentaje de comisión.

function ejecutarTransaccion(monto, callback) {
    // Validamos que el monto sea un número válido
    if (typeof monto !== 'number' || monto <= 0) {
        console.log("El monto debe ser un número positivo.");
        return null;
    }
    // Ejecutamos el callback para obtener la comisión
    const comision = callback(monto);
    const montoFinal = monto + comision;

    // Mostramos los resultados en consola
    console.log(`\nMonto original: Q${monto.toFixed(2)}`);
    console.log(`Comisión aplicada: Q${comision.toFixed(2)}`);
    console.log(`Monto final a pagar: Q${montoFinal.toFixed(2)}`);
    return montoFinal;
}
//Callback: comisión para transferencias (5%)
function comisionTransferencia(monto) {
    return monto * 0.05;
}
//Callback: comisión para pago de servicios (2%)
function comisionPagoServicio(monto) {
    return monto * 0.02;
}
// Ejemplos de uso
console.log("\n*** 6. Callbacks — Transacciones ***");
ejecutarTransaccion(500, comisionTransferencia);
ejecutarTransaccion(300, comisionPagoServicio);



//*******************************************************
//7. Función Recursiva — Búsqueda Jerárquica
//Simulación de un sistema de archivos con carpetas y archivos. Cada carpeta es un objeto y cada archivo es un string.
const sistemaArchivos = {
    "documentos": {
        "trabajo": ["informe.pdf", "presupuesto.xlsx"],
        "personal": ["foto.jpg", "cv.docx"]
    },
    "descargas": ["manual.pdf", "setup.exe"],
    "imagenes": {
        "vacaciones": ["playa.png", "montaña.jpg"],
        "familia": ["cumpleaños.png"]
    }
};

function buscarArchivo(carpeta, nombreArchivo, rutaActual = "") {
    // Recorre cada clave (nombre de subcarpeta o archivo) en la carpeta actual
    for (const clave in carpeta) {
        if (carpeta.hasOwnProperty(clave)) {
            const valor = carpeta[clave];
            const nuevaRuta = rutaActual ? `${rutaActual}/${clave}` : clave;
            // Caso 1: buscar en archivos (array)
            if (Array.isArray(valor)) {
                if (valor.includes(nombreArchivo)) {
                    console.log(`\nArchivo encontrado: ${nombreArchivo}`);
                    console.log(`Ruta: ${nuevaRuta}/${nombreArchivo}`);
                    return true;
                }
            }
            // Caso 2: buscar en subcarpeta (objeto)
            else if (typeof valor === 'object' && valor !== null) {
                const encontrado = buscarArchivo(valor, nombreArchivo, nuevaRuta);
                if (encontrado) {
                    return true; // Si se encontró en la subcarpeta, retornamos true
                }
            }
        }
    }
    return false; // Archivo no encontrado en esta rama
}
// Ejemplos de uso
console.log("\n*** 7. Función Recursiva — Búsqueda de Archivos ***");
// Buscar un archivo que SÍ existe
buscarArchivo(sistemaArchivos, "presupuesto.xlsx");
// Buscar un archivo que NO existe
const existe = buscarArchivo(sistemaArchivos, "reporte_secreto.pdf");
if (!existe) {
    console.log("\nArchivo 'reporte_secreto.pdf' no encontrado.");
}



//*******************************************************
// 8. Clousures — Encapsulación de contexto
// Crea una sesión para un usuario y usa un closure para mantener el conteo de acciones de forma privada.

function crearSesion(usuario) {
    let contadorAcciones = 0; 
    // Retorna una función que "recuerda" el valor de `contadorAcciones` y `usuario`
    return function registrarAccion() {
        contadorAcciones++;
        console.log(`\nUsuario: ${usuario}`);
        console.log(`Acción registrada #${contadorAcciones}`);
    };
}
// Ejemplos de uso
console.log("\n*** 8. Closures — Sesión de Usuario ***");
const sesionAna = crearSesion("Grace"); 
// Registramos acciones (cada llamada aumenta el contador)
sesionAna(); // Acción #1
sesionAna(); // Acción #2
const sesionCarlos = crearSesion("Carlos");
sesionCarlos(); 



//*******************************************************
// 9. Metodo dentro de un Objeto — Representación de entidades

const usuario = {
    nombre: "María López",
    edad: 28,

    presentarse: function() {
        console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años.`);
    },
    cumplirAños: function() {
        this.edad++; //Método que incrementa la edad del usuario en 1 año.
        console.log(`¡Feliz cumpleaños! Ahora tienes ${this.edad} años.`);
    }
};
// Ejemplos de uso
console.log("\n*** 9. Objeto con Métodos — Usuario ***");

usuario.presentarse(); // Muestra los datos iniciales
usuario.cumplirAños(); // Cumplir un año
usuario.presentarse(); // Mostrar datos actualizados



//*******************************************************
// 10. Función constructora — Modelado de entidades

//Función constructora para crear productos.
function Producto(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;

    this.aplicarDescuento = function(porcentaje) { //Método que aplica descuento.
        const descuento = this.precio * (porcentaje / 100);
        this.precio = this.precio - descuento;
    };

    this.mostrar = function() { //Método auxiliar para mostrar el estado del producto.
        console.log(`Producto: ${this.nombre} | Precio: Q${this.precio.toFixed(2)}`);
    };
}
// Ejemplos de uso
console.log("\n* 10. Función Constructora — Productos *");
// Crear tres instancias de Producto
const producto1 = new Producto("Laptop", 4500);
const producto2 = new Producto("Mouse", 120);
const producto3 = new Producto("Teclado", 250);
// Mostrar precios originales
console.log("\n* Precios antes del descuento *");
producto1.mostrar();
producto2.mostrar();
producto3.mostrar();
// Aplicar descuentos
producto1.aplicarDescuento(10);  // 10%
producto2.aplicarDescuento(20);  // 20%
producto3.aplicarDescuento(15);  // 15%
// Mostrar precios después del descuento
console.log("\n* Precios después del descuento *");
producto1.mostrar();
producto2.mostrar();
producto3.mostrar();



//*******************************************************
// 11. Función generadora — Secuencias controladas
//Función generadora que emite números consecutivos de ticket de atención.
function* generadorTickets() {
    let numero = 1;
    while (true) {
        yield numero; // Pausa y devuelve el número actual
        numero++;     // Se incrementa en la siguiente iteración
    }
}
// Ejemplos de uso
console.log("\n*** 11. Función Generadora — Tickets de Atención ***");
const tickets = generadorTickets(); // Crea una instancia del generador
// Generamos y mostramos tres tickets consecutivos
console.log("Ticket #", tickets.next().value);//Cada llamada a .next() devuelve el siguiente valor en la secuencia
console.log("Ticket #", tickets.next().value);
console.log("Ticket #", tickets.next().value);



//*******************************************************
// 12. Función asíncrona — Manipulación de promesas
async function obtenerUsuarios() {
    console.log("\n*** 12. Función Asíncrona — Usuarios ***");
    try {
        // Solicitud HTTP a la API
        const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
        // Verifica si la respuesta es exitosa
        if (!respuesta.ok) {
            throw new Error(`Error en la red: ${respuesta.status} ${respuesta.statusText}`);
        }

        const usuarios = await respuesta.json(); // Convertir la respuesta a JSON
        // Muestra nombre y correo de cada usuario
        console.log("Lista de usuarios:");
        usuarios.forEach(usuario => {
            console.log(`- ${usuario.name} — ${usuario.email}`);
        });
    } catch (error) {
        // Capturamos cualquier error (de red, JSON inválido, etc.)
        console.log("Error al obtener los usuarios:", error.message);
    }
}



//***********************************************************
// 13. Integrando las funciones — Función principal main()

//Función principal que ejecuta secuencialmente las funcionalidades solicitadas.
//Incluye llamadas síncronas y una asíncrona (obtenerUsuarios).

async function main() {
    console.log("\n***** Iniciando Tarea #2 — Integración de Funciones*****\n");

    // i. Calcular un total de compra
    console.log("[1] Cálculo de total de compra");
    const precios = [250, 300, 150, 99.99];
    const totalCompra = calcularTotalCompra(precios);
    console.log(`Subtotal: Q${totalCompra.subtotal.toFixed(2)}`);
    console.log(`IVA (12%): Q${totalCompra.iva.toFixed(2)}`);
    console.log(`Total: Q${totalCompra.total.toFixed(2)}\n`);

    // ii. Crear una sesión de usuario y registrar acciones
    console.log("[2] Cierre: Sesión de usuario");
    const miSesion = crearSesion("Carlos");
    miSesion(); 
    miSesion();
    console.log("");

    // iii. Generar tres tickets
    console.log("[3] Generador de tickets");
    const gen = generadorTickets();
    console.log("Ticket #", gen.next().value);
    console.log("Ticket #", gen.next().value);
    console.log("Ticket #", gen.next().value);
    console.log("");

    // iv. Obtener datos externos
    console.log("[4] Obteniendo usuarios desde API...");
    await obtenerUsuarios(); // Usa await porque es async

    console.log("\nTarea #2 completada exitosamente.\n");
}

// Ejecutando la función principal
main().catch(error => {
    console.error("Error inesperado en main():", error);
});