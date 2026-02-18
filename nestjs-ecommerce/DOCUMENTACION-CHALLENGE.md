# Challenge Fullstack - E-commerce Event-Driven

**Candidato:** Andrés  
**Fecha:** Febrero 2026  
**Stack:** NestJS + PostgreSQL + React + Tailwind CSS

---

## 1. PROBLEMAS DETECTADOS EN EL DISEÑO ORIGINAL

### 🔴 Crítico: Docker Compose incompatible con PostgreSQL 18+

**Problema:** El volumen configurado no funciona con PostgreSQL 18+.

```yaml
# ❌ Original (no funciona)
volumes:
  - ./database-data:/var/lib/postgresql/data/

# ✅ Corregido
volumes:
  - ./database-data:/var/lib/postgresql
```

**Impacto:** Bloqueaba el inicio de la aplicación.

---

### 🟠 Alto: Módulo de Inventario inexistente

**Problema:** La entidad `Inventory` existía en la DB pero no tenía controller, service ni endpoints.

**Solución:** Creamos `InventoryModule` completo con:
- `InventoryController` (endpoints CRUD)
- `InventoryService` (lógica de negocio + emisión de eventos)
- `inventory.dto.ts` (validación)

---

### 🟡 Medio: Validaciones mezcladas con entidades

**Problema:** Decoradores `@IsDefined`, `@IsString` directamente en entidades TypeORM. Viola Single Responsibility Principle.

**Decisión:** No refactorizamos para mantener cambios mínimos. Documentado como deuda técnica.

---

### 🟡 Medio: Acoplamiento directo entre módulos

**Problema:** `AuthService` depende directamente de `UserService` y `RoleService`.

**Solución:** Implementamos sistema de eventos para nuevas funcionalidades sin aumentar el acoplamiento existente.

---

## 2. EVENTOS IMPLEMENTADOS

Implementamos **3 eventos** (el challenge pedía mínimo 2):

### Evento 1: `user.registered`

| Campo | Descripción |
|-------|-------------|
| **Cuándo se emite** | Cuando un usuario se registra exitosamente |
| **Dónde se emite** | `auth.service.ts` → método `register()` |
| **Por qué** | Permite reaccionar al registro sin acoplar código (enviar email, asignar roles, auditoría) |

**Listeners que escuchan:**
- `AuditListener` → Guarda en `audit_log`
- `NotificationListener` → Simula envío de email de bienvenida

---

### Evento 2: `product.activated`

| Campo | Descripción |
|-------|-------------|
| **Cuándo se emite** | Cuando un merchant activa un producto |
| **Dónde se emite** | `product.service.ts` → método `activateProduct()` |
| **Por qué** | Notificar al merchant, invalidar cache, registrar auditoría |

**Listeners que escuchan:**
- `AuditListener` → Guarda en `audit_log`
- `NotificationListener` → Simula notificación al merchant

---

### Evento 3: `inventory.updated`

| Campo | Descripción |
|-------|-------------|
| **Cuándo se emite** | Cuando cambia la cantidad de stock |
| **Dónde se emite** | `inventory.service.ts` → método `updateInventory()` |
| **Por qué** | Alertar stock bajo, detectar stock agotado, auditoría |

**Listeners que escuchan:**
- `AuditListener` → Guarda en `audit_log`
- `LowStockListener` → Alerta si cantidad < 10
- `DepletedStockListener` → Alerta si cantidad = 0

---

## 3. DECISIONES TÉCNICAS

### ¿Por qué `@nestjs/event-emitter` y no RabbitMQ/Kafka?

| Criterio | Decisión |
|----------|----------|
| Complejidad | EventEmitter es nativo, sin infraestructura externa |
| Suficiencia | Para un monolito, es suficiente |
| Migración | Fácil evolucionar a message broker después |
| Testing | Más simple de testear |

**Path de evolución:** EventEmitter → RabbitMQ → Kafka (según escala)

---

### ¿Por qué una carpeta `events/` separada?

```
src/
├── api/           # Lógica de negocio (emiten eventos)
├── events/        # Sistema de eventos (escuchan eventos)
│   ├── events/    # Definición de eventos
│   └── listeners/ # Consumidores desacoplados
```

**Beneficio:** Separación de concerns. Los listeners no contaminan módulos de negocio.

---

### ¿Por qué crear `AuditModule`?

Necesitábamos persistir los eventos para demostrar que funcionan. La tabla `audit_log` guarda:
- Tipo de evento
- Datos del evento (JSON)
- Descripción
- Timestamp

El frontend consulta estos logs para mostrar que el sistema funciona end-to-end.

---

## 4. CÓMO LEVANTAR EL PROYECTO

### Prerequisitos
- Node.js 18+
- Docker y Docker Compose
- npm

### Backend

```bash
# 1. Ir al directorio
cd nestjs-ecommerce

# 2. Instalar dependencias
npm install

# 3. Levantar PostgreSQL
docker-compose up -d

# 4. Ejecutar migraciones
npm run migration:run

# 5. Cargar datos iniciales
npm run seed:run

# 6. Iniciar servidor
npm run start:dev
```

El backend corre en `http://localhost:3000`

### Frontend

```bash
# 1. Ir al directorio
cd ecommerce-frontend

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor
npm run dev
```

El frontend corre en `http://localhost:5173`

### Usuario de prueba

| Campo | Valor |
|-------|-------|
| Email | `admin@admin.com` |
| Password | `12345678` |

---

## 5. ESTRUCTURA DE ARCHIVOS RELEVANTES

```
nestjs-ecommerce/
├── src/
│   ├── api/
│   │   ├── auth/           # Login y registro
│   │   ├── product/        # Productos (emite product.activated)
│   │   ├── inventory/      # Inventario (emite inventory.updated)
│   │   └── audit/          # Logs de auditoría
│   │
│   ├── events/
│   │   ├── events/         # Clases de eventos
│   │   │   ├── user-registered.event.ts
│   │   │   ├── product-activated.event.ts
│   │   │   └── inventory-updated.event.ts
│   │   │
│   │   └── listeners/      # Consumidores
│   │       ├── audit.listener.ts
│   │       ├── notification.listener.ts
│   │       ├── low-stock.listener.ts
│   │       └── depleted-stock.listener.ts
│   │
│   └── database/
│       └── entities/       # Modelos TypeORM

ecommerce-frontend/
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── ProductActions.jsx
│   │   ├── InventoryActions.jsx
│   │   └── AuditLogs.jsx
│   │
│   └── services/
│       └── api.js          # Axios config
```

---

## 6. FLUJO DE UN EVENTO (Ejemplo: Registro)

```
[Frontend]  POST /auth/register
     ↓
[Controller]  auth.controller.ts
     ↓
[Service]  auth.service.ts
     │
     ├── 1. Crea usuario en DB
     │
     └── 2. eventEmitter.emit('user.registered', event)
                    ↓
            [EventEmitter]
                    ↓
        ┌──────────┴──────────┐
        ↓                     ↓
  AuditListener        NotificationListener
        ↓                     ↓
  INSERT audit_log      console.log (email)
        ↓
[Frontend]  GET /audit → Muestra en tabla
```

---

## 7. URLs PÚBLICAS

| Servicio | URL |
|----------|-----|
| Backend | https://illustrious-curiosity-production-564d.up.railway.app |
| Frontend | https://challenge-tecnosoftware.up.railway.app |

---

## 8. REPOSITORIO

**GitHub:** https://github.com/AndresDP25/challenge-tecnosoftware

---

## 9. TESTING MANUAL

### Probar `user.registered`:
1. Ir a la app → tab "Registrarse"
2. Crear cuenta nueva
3. Ver logs → debe aparecer `user.registered`

### Probar `product.activated`:
1. Login como admin
2. Crear producto (elegir categoría)
3. Completar detalles
4. Activar producto
5. Ver logs → debe aparecer `product.activated`

### Probar `inventory.updated`:
1. Login como admin
2. Crear inventario
3. Actualizar cantidad
4. Ver logs → debe aparecer `inventory.updated`

Si cantidad < 10, en la terminal del backend aparece:
```
[LOW STOCK ALERT] ⚠️ Inventory X is low: Y units
```

---

**Última actualización:** 18 Febrero 2026
