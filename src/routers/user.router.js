import { Router, json, urlencoded } from "express";
import passport from "passport";
import { getAll, updateUser, deleteUser } from "../controllers/users.controllers.js";

const router = Router();

router.get("/", getAll);

router.use(json(), urlencoded({ extended: false }));

router.post("/", passport.authenticate("register", { failureRedirect: "/register-failed", successRedirect: "/login" }));

router.param("email", (req, res, next, email) => {
    const regex = /^(?:\d+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})$/;
    if (!regex.test(email)) res.status(400).json({ error: "el formato de mail no es válido" });
    next();
});

router.route("/:email")
    .put(updateUser)
    .delete(deleteUser);

// middleware para poder leer JSON desde el body ↓↓↓ esto permite leer req.body
//router.use(json());


// GET → muestro todos los usuarios q estan en mongo(traigo todos los usuarios de MongoDB) ↓↓↓ READ del CRUD
//router.get("/get-all", async (req, res) => {
    //const users = await userModel.find({});
    //res.json(users);});


// POST → creao usuario (REGISTER) ↓↓↓ CREATE del CRUD
//router.post("/", async (req, res) => {
    //try {
        //const { first_name, last_name, email, age, password } = req.body;
        // genero hash de contraseña con bcrypt
//         const hashedPassword = await bcrypt.hash(password, 10); 
//         const newUser = await userModel.create({
//             first_name,
//             last_name,
//             email,
//             age,
//             password: hashedPassword
//         });
//         res.json(newUser);

//     } catch (error) {
//         res.status(500).json({ error: "Error al crear usuario" });
//     }
// });


// PUT → actualizo usuario ↓↓↓ UPDATE del CRUD
//router.put("/", async (req, res) => {
    //const {_id} = req.query;
    //const update = req.body;
    //const updatedUser = await userModel.updateOne({_id}, update);
    //res.json(updatedUser);});


// DELETE → elimino usuario ↓↓↓ DELETE del CRUD
//router.delete("/", async (req, res) => {
    //const {email} = req.body;
    //const deletedUser = await userModel.deleteOne({email});
    //res.json(deletedUser);});

export default router;