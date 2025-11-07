import express from 'express';/*Framework express */
import conectaBaseDeDatos from './config/conectionDB.js';/* */
import routes from './routes/index.js';
const app = express();/*Se instancia express para usar sus metodos */

routes(app);/*Llama a las rutas del index.js*/ 
//console.log("APP XD", app);
/*Podemos usar await fuera de async por que tenemos en el package.json el type: module */ 
const db = await conectaBaseDeDatos();

/*Tanto "on" y "once" vienen del sistema de eventos de node js llamado EventEmmiter y esto es por que
como usamos moongose.connection, el objeto db hereda de EventEmitter, tanto on y once son escuchadores
que reaccionan cuando un evento ocurre.

* on('error'): Escucha el evento 'error' cada vez que ocurre algo como perdidia de conexon en la base de 
datos o si hay un error en la red, cabe recalcar que simpre que pasa algo se emite un eveneto nuevo.

* once('open'): Lo escucha solo una vez y luego se elimina, 'open' es el evento que indica que la conexion con la
base de datos MongoDb se establecio correctamente. Esto quiere decir que una vez abierta la conexion, ya
no se volvera a emitir 'open', a menos que volvamos a reinciar el servidor*/
db.on('error',(error) => {
    console.log('Error de conexion a la base de datos', error);
});

db.once('open',() => {
    console.log('Base de datos conectada con exito');
});

export default app;

