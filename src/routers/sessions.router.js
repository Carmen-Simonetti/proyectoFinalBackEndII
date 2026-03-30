import { Router, json, urlencoded } from "express";
//import { userModel } from "../models/userModel.js";
//import { generateToken, verifyPassword } from "../utils.js";
import passport from "passport";
import { authenticateConfig } from "../config/passport.js";
import { currentSession, logout, sendResetPasswordEmail, resetPasswordForm, resetPassword } from "../controllers/sessions.controllers.js";

const router = Router();

router.get("/current", currentSession);

router.get("/", (req, res) => {
  res.send("sessions funcionando");
});

router.get("/github-login", passport.authenticate("github", authenticateConfig));

router.post("/register", passport.authenticate("register", authenticateConfig));

router.use(json(),urlencoded({ extended: false }));

router.post("/login", passport.authenticate("login", authenticateConfig));

router.post("/logout", logout);

// Ruta para solicitar recuperación de contraseña 
router.post("/forgot-password", sendResetPasswordEmail); 

// Ruta para mostrar form
router.get("/reset-password", resetPasswordForm);

// Ruta que procesa el POST del formulario (para nueva contraseña)
router.post("/reset-password", resetPassword);

//Mi login ↓↓↓
//router.post("/login", async (req, res) => {
  //const { email, password } = req.body; //Extraigo datos del body del request
  //const user = await userModel.findOne({ email }).lean() ; //Busco el usuario en la base con ".lean" convierto mi user a un objeto plano y lo puedo leer sin problemas 
  //if (!user) {
    //return res.send("usuario no existe");}
  //if (!verifyPassword(password, user.password)) { //comparo pass ingresada con pass encriptada
  //  return res.send("password incorrecta");
  //}
  //const token = generateToken(user); //Creo el JWT usando JSON Web Token
  //res.cookie("jwt", token, { httpOnly: true }); //Guardo el token en una cookie ; httpOnly: el navegador no puede leerla
  //res.send("login correcto");});

//Para ver qué usuario está logueado ↓↓↓ Esta ruta devuelve el usuario actualmente autenticado: Passport usa la estrategia JWT para validar el token que viene en la cookie, si el token es válido, Passport guarda el payload del token en req.user.
// router.get("/current",
//  passport.authenticate("jwt", { session: false }), //Passport: busca el token, lo valida y ejecuta la estrategia JWT
//  (req, res) => {
//     res.send(req.user); //req.user viene del token
//  });

export default router;