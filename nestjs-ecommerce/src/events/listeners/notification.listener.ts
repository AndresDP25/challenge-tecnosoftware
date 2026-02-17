import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import {
  ProductActivatedEvent,
  UserRegisteredEvent,
} from '../events';

/**
 * Listener para notificaciones (emails, push, etc)
 * Simula envío de notificaciones por consola
 * En producción enviaría emails reales
 */
@Injectable()
export class NotificationListener {
  /**
   * Notificar al merchant cuando activa un producto
   */
  @OnEvent('product.activated')
  async handleProductActivated(event: ProductActivatedEvent) {
    console.log(`[NOTIFICATION] 📧 Sending email to merchant ${event.merchantId}`);
    console.log(`  Subject: Product ${event.productId} is now active!`);
    console.log(`  Message: Your product is now visible to customers.`);

    // TODO: Implementar envío real de email
    // await this.emailService.send({
    //   to: merchantEmail,
    //   subject: 'Product activated',
    //   template: 'product-activated',
    //   data: event,
    // });
  }

  /**
   * Enviar email de bienvenida a nuevos usuarios
   */
  @OnEvent('user.registered')
  async handleUserRegistered(event: UserRegisteredEvent) {
    console.log(`[NOTIFICATION] 📧 Sending welcome email to ${event.email}`);
    console.log(`  Subject: Welcome to our E-commerce!`);
    console.log(`  Message: Thank you for registering.`);

    // TODO: Implementar envío real de email
    // await this.emailService.sendWelcomeEmail(event.email);
  }
}


