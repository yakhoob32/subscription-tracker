// /* eslint-disable no-unused-vars */
import nodemonmailer from "nodemailer";
import { EMAIL_PASSWORD } from './env.js'

export const accountEmail = 'subscription32yakhoob@gmail.com'


const transporter = nodemonmailer.createTransport({
    service: 'gmail',
    auth: {
        user: accountEmail,
        pass: EMAIL_PASSWORD
    }
})

export default transporter;