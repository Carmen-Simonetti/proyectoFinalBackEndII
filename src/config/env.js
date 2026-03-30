//?--------------VARIABLES DE ENTORNO----------------------------

import { config } from "dotenv";
config();

export const env = {
    MONGO_URL: process.env.MONGO_URL,
    PORT: process.env.PORT,
    JWT_SECRET: process.env.JWT_SECRET,
    COOKIE_SECRET: process.env.COOKIE_SECRET,
    GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID,
    GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET,
    MAILING_ACCOUNT: process.env.MAILING_ACCOUNT,
    MAILING_PASS: process.env.MAILING_PASS
}