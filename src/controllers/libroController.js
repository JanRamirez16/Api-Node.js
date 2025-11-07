import { autorModel } from '../models/autor.js';
import libroModel from '../models/libros.js';

class LibroController {
    async listaLibros(req, res) {
        try{
            /* embedding, tambien se puede usar reference. Se usa dentro de find los "{}" para que
            traiga todos los libros*/
            const listaLibros = await libroModel.find({});
            res.status(200).json(listaLibros);
        }catch(error){
            res.status(500).json({error:`Error: ${error.message} - No fue posible consultar los libros`});
        }
    }

    async listaLibroPorId(req,res){
        const id  = req.params.id;//req.params.id trae el id que se pasa por la url
        try{
            //console.log(req.params.id);
            const libro = await libroModel.findById(id);
            res.status(200).json(libro); 
        }catch(error){
            res.status(500).json({error:`Error: ${error.message} - No fue posible consultar el libro con id: ${id}`});
        }
    };

    async creaLibro(req, res) {
        try{
            /*Estas 3 lineas de acontinuacion son para buscar el autor en otro documento de mongodb y copear su contenido para 
            ponerlo en un nuevo docuemnto para crear un libro.
            Aqui el libro queda enbutido con el autor, ESTOS PASOS SON "embedding" */
            const dataLibro = req.body;//req.body trae los datos que se envian en el cuerpo de la peticion
            const autorLibro = await autorModel.findById(dataLibro.autor);//busca el autor por id

            /*el spread operator " ... ", copea del objeto dataLibro, despues se crea un objeto interno
            que copea solo el contenido del autor gracias a " _doc "*/
            const libroCompleto = { ...dataLibro, autor: { ...autorLibro._doc} };
            const nuevoLibro = await libroModel.create(libroCompleto);//crea el libro con el autor ya copiado
            res.status(201).json({result:true, nuevoLibro: nuevoLibro}); 
        }catch(error){
            res.status(500).json({error:`Error: ${error.message} - No pudo ser posible hacer el registro del libro`});
        }
        
    }

    async actualizaLibroPorId(req,res){
        const id  = req.params.id;//req.params.id trae el id que se pasa por la url
        try{
            
            await libroModel.findByIdAndUpdate(id, req.body);//aqui espera el id y los datos que vienen en el cuerpo de la peticion con req.body
            res.status(200).json({result:true, mensaje: 'Libro actualizado con exito'}); 
        }catch(error){
            res.status(500).json({error:`Error: ${error.message} - No fue posible actualizar el libro con id: ${id}`});
        }
    }

    async eliminaLibroPorId(req,res) {
        const id = req.params.id;//req.params.id trae el id que se pasa por la url
        try{
            await libroModel.findByIdAndDelete(id);
            res.status(200).send('El libro fue borrado con exito');    
        }catch(error){
            res.status(500).json({error:`Error: ${error.message} - No fue posible eliminar el libro con id: ${id}`});
        }
        
    }

    async listaLibrosParametros(req, res){
        try{
            /*Destructuracion por que cuando le pasamos en la url por ejemplo ?editorial=Editorial Madrid, con la
            desestructuracion tomamos el valor de editorial de la url que es Editorial Madrid  */
            const { editorial } = req.query;//re.query trae los parametros que se pasan por la url 
            //console.log( req.query);
            const listaLibros = await libroModel.find({ editorial }); /*editorial: editorial. Esto es valido pero como se llama igual lo dejamos solo con editorial */
            res.status(200).json(listaLibros);
        }catch(error){
            res.status(500).json({
                error:`Error: ${error.message} - No fue posible consultar los libros por parametro.`});
        }
    }

}
 
export default new LibroController();