import { IsInt, IsNotEmpty, IsString, Length, Min } from 'class-validator';

/**
 * DTO para crear un nuevo registro de inventario
 * Valida que los datos sean correctos antes de guardar en DB
 */
export class CreateInventoryDto {
  @IsInt()
  @IsNotEmpty()
  productVariationId: number;

  @IsString()
  @Length(2, 7) // Códigos de país como "AR", "USA", etc.
  @IsNotEmpty()
  countryCode: string;

  @IsInt()
  @Min(0) // No permitir cantidades negativas
  quantity: number;
}

/**
 * DTO para actualizar la cantidad de stock
 * Solo permite actualizar la cantidad
 */
export class UpdateInventoryDto {
  @IsInt()
  @Min(0)
  quantity: number;
}


