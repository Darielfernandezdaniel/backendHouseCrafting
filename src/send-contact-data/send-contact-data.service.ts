import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import sgMail from '@sendgrid/mail';
import { ContactDataFormDto } from './dto/contactDataForm.dto';

@Injectable()
export class SendContactDataService {
  private readonly logger = new Logger(SendContactDataService.name);

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('SENDGRID_API_KEY');
    if (!apiKey) {
      throw new Error('SENDGRID_API_KEY no está configurada');
    }
    sgMail.setApiKey(apiKey);
    this.logger.log('SendGrid API Key configurada correctamente');
  }

  async sendToSendGrid(contactData: ContactDataFormDto) {
    const msgToClient = {
      to: contactData.email,
      from: 'housecrafting44@gmail.com',
      subject: `Gracias por contactar, ${contactData.name}`,
      html: `
<table style="width: 100%; max-width: 600px; margin: 0 auto; border: 3px solid gold; border-radius: 8px; font-family: Arial, sans-serif;">
  <!-- Cabecera con imagen -->
  <tr>
    <td style="text-align: center; padding: 20px;">
      <img src=https://housecrafting.es/assets/cabecera.jpg alt="HouseCrafting Logo" style="max-width: 150px;">
    </td>
  </tr>

  <!-- Título central -->
  <tr>
    <td style="text-align: center; padding: 10px;">
      <h2 style="color: #333;">Gracias por elegir HouseCrafting</h2>
    </td>
  </tr>

  <!-- Mensaje profesional -->
  <tr>
    <td style="padding: 20px; color: #555; line-height: 1.6;">
      <p>Estimado/a <strong>${contactData.name}</strong>,</p>
      <p>Queremos agradecerle por confiar en nuestros servicios. Nos pondremos en contacto con usted lo antes posible para atender su solicitud.</p>
      <p><strong>Información de contacto proporcionada:</strong></p>
      <ul>
        <li>Email: ${contactData.email || 'No proporcionado'}</li>
        <li>Teléfono: ${contactData.phone || 'No proporcionado'}</li>
        <li>Servicio solicitado: ${contactData.services}</li>
      </ul>
      <p>Atentamente,</p>
      <p><strong>El equipo de HouseCrafting</strong></p>
    </td>
  </tr>

  <!-- Pie de correo -->
  <tr>
    <td style="text-align: center; padding: 10px; font-size: 12px; color: #999;">
      © 2025 HouseCrafting. Todos los derechos reservados.
    </td>
  </tr>
</table>
`,
    };

    const msgToMe = {
      to: 'housecrafting44@gmail.com',
      from: 'housecrafting44@gmail.com',
      subject: `Nuevo contacto: ${contactData.name}`,
      html: `
        <p>Nuevo cliente ha solicitado información.</p>
        <p><strong>Nombre:</strong> ${contactData.name}</p>
        <p><strong>Contacto:</strong> ${contactData.email || contactData.phone}</p>
        <p><strong>Servicios:</strong> ${contactData.services}</br></p>
      `,
    };

    try {
      await sgMail.send(msgToClient); // correo para el cliente
      await sgMail.send(msgToMe); // correo para ti

      this.logger.log(`Correos enviados correctamente`, msgToClient);
      return { message: 'Correos enviados correctamente' };
    } catch (error) {
      this.logger.error(
        'Error enviando correos',
        error.response?.body || error,
      );
      throw new Error(`Error al enviar email: ${error.message}`);
    }
  }
}
