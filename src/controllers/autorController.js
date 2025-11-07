import { autorModel } from '../models/autor.js';

class AutorController {
    async listaAutores(req, res) {
        try{
            const listaAutores = await autorModel.find({});
            res.status(200).json(listaAutores);
        }catch (error) {
            res.status(500).json({
                error: `Error: ${error.message} - No fue posible consultar los autores`,
            });
        }
        
    }

    async listaAutorPorId(req,res){
        const id  = req.params.id;
        try{
            const autor = await autorModel.findById(id);
            res.status(200).json(autor); 
        }catch(error){
            res.status(500).json({error:`Error: ${error.message} - No fue posible consultar el autor con id: ${id}`});
        }
    };

    async creaAutor(req, res) {
        try{
            const nuevoAutor = await autorModel.create(req.body);
            res.status(201).json({result:true, nuevoAutor: nuevoAutor}); 
        }catch(error){
            res.status(500).json({error:`Error: ${error.message} - No pudo ser posible hacer el registro del autor`});
        }
        
    }

    async actualizaAutorPorId(req,res){
        const id  = req.params.id;
        try{
            await autorModel.findByIdAndUpdate(id, req.body);
            res.status(200).json({result:true, mensaje: 'Autor actualizado con exito'}); 
        }catch(error){
            res.status(500).json({error:`Error: ${error.message} - No fue posible actualizar el autor con id: ${id}`});
        }
    }

    async eliminaAutorPorId(req,res) {
        const id = req.params.id;
        try{
            await autorModel.findByIdAndDelete(id);
            res.status(200).send('El autor fue borrado con exito');    
        }catch(error){
            res.status(500).json({error:`Error: ${error.message} - No fue posible eliminar el autor con id: ${id}`});
        }
        
    }
}

export default new AutorController();