/**
 * Evento emitido cuando un nuevo usuario se registra
 * Útil para asignar rol default, enviar email de bienvenida, auditoría
 */
export class UserRegisteredEvent {
  userId: number;
  email: string;
  timestamp: Date;

  constructor(userId: number, email: string) {
    this.userId = userId;
    this.email = email;
    this.timestamp = new Date();
  }
}


