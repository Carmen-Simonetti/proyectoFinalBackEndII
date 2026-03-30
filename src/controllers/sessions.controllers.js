//?-------------------Dao: clase que implementa los métodos de los modelos

import { generateResetToken, validateToken, hashPassword, verifyPassword } from "../utils.js";
import UsersDAO from "../models/dao/UsersDAOMongo.js";
import { transport } from "../config/mailing.js";
import { UsersDTO } from "../models/dto/UsersDTO.js";
import { env } from "../config/env.js"


export async function currentSession(req, res) {
    const user = req.user || req.session.user;
    if (!user) {
        return res.status(401).json({ error: "No autenticado" });
    }
    const userDTO = new UsersDTO().sessionData(user);
    res.json(userDTO);
}

// export async function currentSession(req, res) {
//     res.send(req.user || req.session.user);
// }

export async function logout(req, res) {
    req.session.destroy();
    res.clearCookie("connect.sid")
        .redirect("/login");
}

export async function sendResetPasswordEmail(req, res) {
    const { email } = req.body;
    const user = await UsersDAO.findByEmail(email);
    if (!user) {
        return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const token = generateResetToken(user.email);
    const resetLink = `http://localhost:4000/api/sessions/reset-password?token=${token}`;

    await transport.sendMail({
        from: env.MAILING_ACCOUNT,
        to: user.email,
        subject: "Restablecer tu contraseña",
        html: `
            <h1>Restablecer contraseña</h1>
            <p>Hacé click en el botón para cambiar tu contraseña. Este link expira en 1 hora.</p>
            <a href="${resetLink}">Restablecer contraseña</a>
        `
    });

    res.json({ message: "Correo de recuperación enviado" });
}

//Ruta GET para el formulario con el token ↓↓↓

export function resetPasswordForm(req, res) {
    const token = req.query.token; // viene del link del mail
    res.render("reset-password", { token });
}

// Permitir o no contraseña
export async function resetPassword(req, res) {
    const { token, newPassword } = req.body;
    try {
        const payload = validateToken(token, env.JWT_SECRET);
        const user = await UsersDAO.findByEmail(payload.email);
        if (!user) {
            return res.status(404).send("Usuario no encontrado");
        }
        // No permitir la misma contraseña
        if (verifyPassword(newPassword, user.password)) {
            return res.send("No podés usar la misma contraseña que la anterior");
        }
        //Guardo nueva contraseña
        user.password = hashPassword(newPassword);
        await UsersDAO.updateUser(user._id, user);
        res.send("Contraseña restablecida correctamente");
    } catch (error) {
        res.send("Token inválido o expirado");
    }
}