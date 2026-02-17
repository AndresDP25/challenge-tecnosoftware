import { Injectable } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager } from 'typeorm';
import { AuditLog } from '../../../database/entities/audit-log.entity';

/**
 * Service para registrar logs de auditoría
 * Guarda quién hizo qué y cuándo
 */
@Injectable()
export class AuditService {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {}

  /**
   * Crear un log de auditoría
   */
  async createLog(
    eventType: string,
    eventData: any,
    description?: string,
    userId?: number,
  ): Promise<AuditLog> {
    const log = this.entityManager.create(AuditLog, {
      eventType,
      eventData,
      description,
      userId,
    });

    return this.entityManager.save(log);
  }

  /**
   * Obtener logs por tipo de evento
   */
  async getLogsByEventType(eventType: string): Promise<AuditLog[]> {
    return this.entityManager.find(AuditLog, {
      where: { eventType },
      order: { createdAt: 'DESC' },
    });
  }

  /**
   * Obtener logs recientes (últimos 100)
   */
  async getRecentLogs(): Promise<AuditLog[]> {
    return this.entityManager.find(AuditLog, {
      order: { createdAt: 'DESC' },
      take: 100,
    });
  }

  /**
   * Obtener todos los logs (con filtro opcional por eventType)
   * Usado por el endpoint GET /audit
   */
  async getLogs(eventType?: string): Promise<AuditLog[]> {
    if (eventType) {
      return this.getLogsByEventType(eventType);
    }
    return this.getRecentLogs();
  }

  /**
   * Alias para compatibilidad con el frontend
   */
  async findAll(): Promise<AuditLog[]> {
    return this.getRecentLogs();
  }
}


