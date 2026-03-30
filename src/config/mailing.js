import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

export const transport = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  auth: {
    user: env.MAILING_ACCOUNT,
    pass: env.MAILING_PASS
  },
  tls: {
    ciphers: 'SSLv3'
  }
});