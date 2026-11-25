import nodemailer from 'nodemailer';

let transporter;

async function getTransporter() {
    if (!transporter) {
        const testAccount = await nodemailer.createTestAccount();

        transporter = nodemailer.createTransport({
            host: 'smtp.ethereal.email',
            port: 587,
            secure: false,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass
            }
        });
    }

    return transporter;
}

export async function sendEmail(to, subject, text) {
    const emailTransporter = await getTransporter();

    const info = await emailTransporter.sendMail({
        from: 'Janus Birch <noreply@example.com>',
        to,
        subject,
        text
    });

    console.log('Email preview:', nodemailer.getTestMessageUrl(info));
}
