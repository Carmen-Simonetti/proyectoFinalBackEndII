import { model, Schema } from "mongoose";

const userSchema = new Schema({ //estructura de documento de mi usuario (campos) que se almacena en mi colección "users"
  first_name: String,
  last_name: String,
  email: {
    type: String,
    unique: true //no puede haber dos usuarios con el mismo email
  },
  age: Number,
  password: { 
    type: String,
    required: true
    },
  cart: {
    type: Schema.Types.ObjectId, // almacena el ID del carrito de mi usuario
    ref: "carts"
  },
  role: {
    type: String,
    default: "user" //si no especifico rol automaticamente se hace user ( esto sirve para autorizacion )
  }
});

export const userModel = model("user", userSchema); //Creo el modelo que interactúa con colección users