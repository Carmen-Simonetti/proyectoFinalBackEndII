import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as GitHubStrategy } from "passport-github2";
import { cookieExtractor } from "../utils.js";
import { ExtractJwt, Strategy as JWTStrategy } from "passport-jwt";
import UsersDAO from "../models/dao/UsersDAOMongo.js";
import { hashPassword, verifyPassword } from "../utils.js";
import { UsersDTO } from "../models/dto/UsersDTO.js";
import { env } from "./env.js";

// -------------OBJETOS DE CONFIGURACION------------------
// -------------------------------------------------------
export const authenticateConfig = {
    failureRedirect: "/login-failed",
    successRedirect: "/profile"
}

const localConfig = {
    passReqToCallback: true,
    usernameField: "email",
    passwordField: "password",
    session: true
}

const githubConfig = {
    clientID: env.GITHUB_CLIENT_ID,
    clientSecret: env.GITHUB_CLIENT_SECRET,
    callbackURL: "http://localhost:4000/api/sessions/githubcallback"
}

const jwtConfig = {
    jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
    secretOrKey: env.JWT_SECRET
}

// ----------------------------CALLBACKS------------------
// -------------------------------------------------------
async function githubCall(accessToken, refreshToken, profile, done) {
    const { _json } = profile;
    const user = await UsersDAO.findByEmail(profile._json.id);
    if (!user) {
        const newUser = await UsersDAO.create({
            first_name: _json.login,
            email: _json.id,
            password: "1"
        })
        return done(null, newUser.toJSON());
    } else {
        return done(null, user);
    }
}

// REVISAR ANTES DE PUSHEAR
async function registerCall(req, email, password, done) {
    try {
        const user = req.body;
        const userExists = await UsersDAO.findByEmail(email);
        if (userExists) {
            console.log("ya existe una cuenta para ese mail");
            return done(null, false);
        }
        const newUser = await UsersDAO.create(new UsersDTO().saveUser(user));
        return done(null, newUser);
    } catch (error) {
        return done(error.message);
    }
}

async function loginCall(req, email, password, done) {
    try {
        const user = await UsersDAO.findByEmail(email);
        if (!user) {
            return done(null, false);
        }
        if (verifyPassword(password, user.password)) {
            return done(null, user);
        } else {
            return done(new Error("las credenciales no coinciden"), false);
        }
    } catch (error) {
        return done(error.message);
    }
}

function jwtCall(payload, done) {
    try {
        return done(null, payload);
    } catch (error) {
        return done(error);
    }
}

function initializePassport() {

    passport.use("register", new LocalStrategy(localConfig, registerCall));

    passport.use("login", new LocalStrategy(localConfig, loginCall));

    passport.use("github", new GitHubStrategy(githubConfig, githubCall));

    passport.use("jwt", new JWTStrategy(jwtConfig, jwtCall));

    passport.serializeUser((user, done) => {
        return done(null, user._id);
    });
    passport.deserializeUser(async (id, done) => {
        const user = await UsersDAO.findById(id);
        return done(null, user);
    });
}

export default initializePassport;

// //?---------------PASSPORT SIRVE PARA VALIDAR USUARIOS, ROKEN Y CONTRASEÑA--------------------

// function initializePassport() {  //TODO EL CÓDIGO VA DENTRO DEL OBJETO DE CONFIGURACION ↓↓↓ ESO ES LO MÁS COMPLEJO DE ENTENDER DE PASSPORT

//     passport.use("register", //estrategia para registro identificador "register" q crea usuario
//         new LocalStrategy({ //objeto que configura la estrategia "LocalStrategy" 
//             passReqToCallback: true, //ejecuta parecido al next
//             usernameField: "email", //usa email como usuario
//             passwordField: "password", //usa password
//             session: true             //usa sessiones
//         },
//             async (req, email, password, done) => { //logica; dentro del mismo constructor recibe un callback donde passport usa la funcion done pra pasarle req,email,passw )
//                 try {
//                     const user = req.body; //recupero datos del body
//                     const userExists = await userModel.findOne({ email }); //busca en Mongo un usuario
//                     if (userExists) {
//                         console.log("ya existe una cuenta para ese mail");
//                         done(null, false);
//                     }
//                     const hashedPassword = hashPassword(password); //encripto contraseña con bcrypt
//                     const newUser = await userModel.create({ email, password: hashedPassword }); //paso a la creacion del usuario y guardo en mongoDB
//                     return done(null, newUser); //Passport recibe el usuario creado
//                 } catch (error) {
//                     done(error.message);
//                 }
//             })
//     )

//     passport.serializeUser((user, done) => {//esto viene de la base de datos; 
//         done(null, user._id); //busco el id del usuario recuperado de mongo
//     });

//     passport.deserializeUser(async (id, done) => {
//         const user = await userModel.findById(id); //busco en el modelo de usuario el id 
//         done(null, user); //devuelve datos del usuario que ahora fue buscado en la base de datos 
//     });
//     passport.use("login",
//         new LocalStrategy({
//             usernameField: "email",
//             passwordField: "password",
//             session: true
//         },
//             async (email, password, done) => {
//                 try {
//                     const user = await userModel.findOne({ email }).lean();
//                     if (!user) {
//                         return done(null, false);
//                     }
//                     if (verifyPassword(password, user.password)) {
//                         return done(null, user);
//                     } else {
//                         return done(new Error("las credenciales no coinciden"), false);
//                     }
//                 } catch (error) {
//                     return done(error.message);
//                 }
//             })
//     )

// //Creo la estrategia jwt ↓↓↓ que valida el token
//     passport.use("jwt", new JWTStrategy({
//         jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]), //jwtFromRequest: le digo de donde se extrae el token
//         secretOrKey: env.JWT_SECRET //clave para verificar el token
//     }, async (payload, done) => { //Esta función se ejecuta cuando Passport valida el token; payload: passport recibe datos que estaban dentro del token (email y pass); done: función para devolver resultado
//         try {
//             return done(null, payload);
//         } catch (error) {
//             return done(error);
//         }
//     }))
// }
