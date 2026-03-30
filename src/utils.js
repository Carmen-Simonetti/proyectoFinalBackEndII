
import { dirname } from "path";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken"; //JWT es una libreria q sirve para crear y verificar tokens (login con JWT)
import bcrypt from "bcrypt";    // Para hacer contraseñas seguras (encriptadas y no en texto plano)
//import passport from "passport"; // middleware de autenticación
import { env } from "./config/env.js"; // importo las variables de entorno (donde están las contraseñas)

const filePath = fileURLToPath(import.meta.url);
const __dirname = dirname(filePath);

export default __dirname;

// CREO TOKEN ↓↓↓ una vez que el usuario se loguea --genera un token--
export function generateToken(user) {
    console.log(user);
    return jwt.sign(user, env.JWT_SECRET); //creo token
}

// VALIDO TOKEN ↓↓↓ -- compruebo si el token es válido --
export function validateToken(token, secret) { //recibe el token y la clave
    return jwt.verify(token, secret);
}

// HASHEAR contraseña ↓↓↓ --encripto password-- y la guarda en mongodb
export function hashPassword(password) { //export significa que esta función se puede usar en otros archivos.
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10)) //bcrypt.genSaltSync(10) genera un salt (string aleatorio que se agrega a la contraseña para generar un hasheado único)
}

// --Verifico contraseña ingresada -- si coincide con el hash almacenado ↓↓↓ cuando el usuario hace login (toma la contraseña ingresada, la vuelve a hashear y la compara con la guardada)
export function verifyPassword(password, hashedPassword) {
    return bcrypt.compareSync(password, hashedPassword); // bcrypt vuelve a procesar la contraseña ingresada usando
// el salt contenido en el hash guardado y compara ambos resultados.
}

//Esta función --saca el token de las cookies-- ↓↓↓ lo usa Passport para autenticar usuarios (validación)
export function cookieExtractor(req) { //recibe la request --> recibe la solicitud que envía el cliente al servidor.
    if (req && req.cookies) 
    return req.cookies["jwt"];
}

export function generateResetToken(email) {  
    return jwt.sign({ email }, env.JWT_SECRET, { expiresIn: "1h" });
}

//Recibo una estrategia de passport ↓↓↓ -- valido usuario con passport --
// export function customPassportCall(strategy) {
//     return async (req, res, next) => {
//         passport.authenticate(strategy, (error, user, info) => { //passport intenta validar el usuario
//             if (error) return next(error)
//             if (!user) {
//                 return res.status(401).json({ error: info.messages ? info.messages : info.toString() })
//             }
//             req.user = user;
//             next();
//         })(req, res, next)
//     }
// }