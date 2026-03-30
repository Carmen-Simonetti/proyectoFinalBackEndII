import express from "express"; //importo express q es el framework que uso para crear el servidor backend
import session from "express-session";
import MongoStore from "connect-mongo";
import { env } from "./config/env.js";
import MongoSingleton from "./config/database.js";
import sessionsRouter from "./routers/sessions.router.js";
import usersRouter from "./routers/user.router.js";
import passport from "passport";
import cookieParser from "cookie-parser";
import initializePassport from "./config/passport.js";
import cors from "cors";
import nodemailer from "nodemailer";
import handlebars from "express-handlebars";
import productosRouter from "./routers/router.productos.js";


//creo mi app express ↓↓↓ 
const app = express();

app.use(express.urlencoded({ extended: true }));
app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.use(express.json());
app.use(cookieParser());

app.use(session({
    cookie: {
        maxAge: 3600000,
        httpOnly: true
    },
    store: MongoStore.create({
        mongoUrl: env.MONGO_URL,
        ttl: 60,
        autoRemove: "interval",
        autoRemoveInterval: 70
    }),
    secret: env.COOKIE_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.use(passport.session());
initializePassport();
app.use(passport.initialize());

app.get("/login", (req, res) => {
  res.render("login");
});

app.use(cors({origin: ["http://127.0.0.1:5500"]}));

app.use("/api/users", usersRouter); //le digo a Express q cuando llegue una req q empiece con /api/users. ahi lo mando a usersRouter y ahi lo maneja la ruta q corresponde q ejecuta el código perteneciente a esa ruta
app.use("/api/sessions", sessionsRouter); //conecto con rutaas 
app.use("/api/products", productosRouter);

app.listen(env.PORT, () => {
    console.log("servidor escuchando en el puerto " + env.PORT);
    MongoSingleton.getInstance();
});


//verificacion en 2 pasos
//?---------------objeto de configuración ↓↓↓ 

const transport = nodemailer.createTransport(
    {
        service: "gmail",
        port: 587,
        auth: {
            user: env.MAILING_ACCOUNT,
            pass: env.MAILING_PASS
        }
    }
)

// //?---------------------- objeto de ejecución ↓↓↓ prueba en clase 
// await transport.sendMail({
//     from: "francopeluzo25@gmail.com",
//     to: "francopeluzo25@gmail.com",
//     subject: "correo de prueba",
//     html: 
//     `<h1> Hola </h1>
//     <h2> Este es un correo de prueba </h2>`
// })