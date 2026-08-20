import { Injectable, InternalServerErrorException } from '@nestjs/common';

import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
  private readonly transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: Number(process.env.MAIL_PORT ?? 587),
      secure: process.env.MAIL_SECURE === 'true',

      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASSWORD,
      },
    });
  }

  async sendPasswordResetOtp(
    email: string,
    otp: string,
  ): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: process.env.MAIL_FROM,
        to: email,
        subject: 'Reset Password - Math For Fun',

        text: `
Kode OTP reset password kamu adalah: ${otp}

Kode ini berlaku selama 10 menit.

Jika kamu tidak meminta reset password, abaikan email ini.
        `.trim(),

        html: `
          <div
            style="
              font-family: Arial, sans-serif;
              max-width: 520px;
              margin: 0 auto;
              padding: 24px;
            "
          >
            <h2>Reset Password</h2>

            <p>
              Kami menerima permintaan untuk mereset password
              akun Math For Fun kamu.
            </p>

            <p>Kode OTP kamu:</p>

            <div
              style="
                font-size: 32px;
                font-weight: bold;
                letter-spacing: 8px;
                margin: 24px 0;
              "
            >
              ${otp}
            </div>

            <p>
              Kode ini berlaku selama <strong>10 menit</strong>.
            </p>

            <p>
              Jika kamu tidak meminta reset password,
              abaikan email ini.
            </p>
          </div>
        `,
      });
    } catch (error) {
      throw new InternalServerErrorException(
        'Gagal mengirim email reset password',
      );
    }
  }
}