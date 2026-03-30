//?-------------CONEXIÓN A LA BASE DE DATOS----------------------------

import { connect } from "mongoose";
import { env } from "./env.js";     

// export async function mongoConnect(){
//     await connect(env.MONGO_URL);
// }

export default class MongoSingleton{
    static #instance;
    constructor(){
        connect(env.MONGO_URL)
    }

    static getInstance(){
        if(this.#instance){
            console.log("ya habia una instancia conectada");
            return this.#instance;
        }else{
            this.#instance = new MongoSingleton();
            console.log("se ha conectado la instancia unica");
            return this.#instance;
        }
    }
}