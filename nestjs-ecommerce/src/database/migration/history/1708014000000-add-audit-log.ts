import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddAuditLog1708014000000 implements MigrationInterface {
  name = 'AddAuditLog1708014000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "audit_log" (
        "id" SERIAL NOT NULL,
        "eventType" character varying(100) NOT NULL,
        "userId" integer,
        "eventData" jsonb NOT NULL,
        "description" text,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_audit_log_id" PRIMARY KEY ("id")
      )`,
    );

    await queryRunner.query(
      `CREATE INDEX "IDX_audit_log_eventType" ON "audit_log" ("eventType")`,
    );

    await queryRunner.query(
      `CREATE INDEX "IDX_audit_log_createdAt" ON "audit_log" ("createdAt")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "IDX_audit_log_createdAt"`);
    await queryRunner.query(`DROP INDEX "IDX_audit_log_eventType"`);
    await queryRunner.query(`DROP TABLE "audit_log"`);
  }
}


