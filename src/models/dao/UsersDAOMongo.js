//!------------------  Usuarios Data Access Object (capa que maneja datos) MongoDB 
//?----------------------- el DAO unicamente tiene que ocuparse de operaciones contra la capa de persistencia; No puede ejecutar lógica de negocio; Su único trabajo es hablar con la base de datos; ej: Crear usuarios en la DB, buscar usuarios, actualizar datos, eliminar registros o sea CRUD.

import { userModel } from "../userModel.js";

//usamos el módelo adentro de un método x si algun dia tenemos que cambiar el modelo de persistencia o sea dejar de utilizar mongo DB con mongoose y pasar a utilizar otra cosa. si conservamos una class con ciertos métodos en otra class que sea idéntica podriamos llamar a los mismos métodos para q cuando se llama al controlador o al servicio como fase intermedia lo unico q hay q hacer es cambiar la linea de importacion 

class UsersDAO {

    async getAll() {
        return await userModel.find({});
    }

    async updateByEmail(email, update) {
        return await userModel.updateOne({ email }, update);
    }

    async deleteByEmail(email) {
        return await userModel.deleteOne({ email });
    }

    async findByEmail(email) {
        return userModel.findOne({ email }).select("+password").lean();
    }

    async create(user) {
        return userModel.create(user);
    }

    async findById(id) {
        return await userModel.findById(id).lean();
    }
}

export default new UsersDAO();