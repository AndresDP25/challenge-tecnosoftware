import {
  Entity,
  Column,
  CreateDateColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';

/**
 * Entidad para guardar logs de auditoría
 * Registra todas las acciones importantes del sistema
 */
@Entity()
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  eventType: string; // 'product.activated', 'inventory.updated', etc.

  @Column({ type: 'int', nullable: true })
  userId: number; // Quién ejecutó la acción (si aplica)

  @Column({ type: 'jsonb' })
  eventData: any; // Datos del evento en formato JSON

  @Column({ type: 'text', nullable: true })
  description: string; // Descripción legible

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;
}


