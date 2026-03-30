import { Router, json, urlencoded } from "express";

// CLASE WRAPPER, ES DECIR, ENVUELVE UNA FUNCIONALIDAD
// ESTA CLASE SERÁ, ADEMÁS, LA BASE DE TODOS LOS ROUTERS QUE QUERRAMOS
// PERSONALIZAR

export class CustomRouter {
    // CREO LA PROPIEDAD ROUTER CONTENIENDO AL ROUTER BASE DE EXPRESS
    router = Router();

    // INIT SOLO SE DECLARA, SERA SOBREESCRITA EN LAS CLASES HIJAS
    init() { };

    constructor() {
        // AL INSTANCIAR LA CLASE SE EJECUTA EL METODO INIT, QUE SERA
        // IMPLEMENTADO POR LAS CLASES HIJAS
        this.init();
    }

    // RETORNA EL ROUTER
    getRouter() {
        return this.router;
    }

    // SE ESPERA QUE SE DESARROLLEN LOS METODOS PERSONALIZADOS
    // CADA METODO PERSONALIZADO HARÁ ALGÚN USO DEL ROUTER, POR EJEMPLO, DEBEMOS
    // REESCRIBIR LOS METODOS DE NUESTRO CRUD CON LOS CAMBIOS DESEADOS

    // ESTA ES LA SINTAXIS GENERAL PARA CADA VERBO HTTP, TENEMOS GET DE EJEMPLO
    get(path, ...callbacks) {
        this.router.get(
            path,
            json(),
            urlencoded({extended : true}),            
            this.applyCallbacks(callbacks))
    }

    post(path, ...callbacks) {
        this.router.post(
            path,
            this.applyCallbacks(callbacks))
    }

    put(path, ...callbacks) {
        this.router.post(
            path,
            this.applyCallbacks(callbacks))
    }

    delete(path, ...callbacks) {
        this.router.post(
            path,
            this.applyCallbacks(callbacks))
    }
    // ESTA FUNCION ES LA QUE APLICA LOS CALLBACKS PERSONALIZADOS A
    // CADA RUTA
    // RECORDAR QUE CADA CALLBACK TIENE LA FIRMA (req, res, next), ASÍ QUE
    // params VA A REPRESENTAR A LOS ARGUMENTOS DEL CALLBACK
    applyCallbacks(callbacks) {
        return callbacks.map(callback => async (...params) => {
            try {
                // APPLY ES UN METODO DE LOS OBJETOS DE TIPO FUNCTION QUE PERMITE
                // "INYECTAR" UN CONTEXTO (this) Y UN ARRRAY DE PARAMETROS
                await callback.apply(this, params)
            } catch (error) {
                console.log(error)
            }
        })
    }
}