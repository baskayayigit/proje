import { IsArray, IsDateString, IsOptional, IsString, IsUUID } from 'class-validator';

export class UpdateSessionDto {
  @IsOptional()
  @IsDateString()
  scheduledAt?: string;

  @IsOptional()
  @IsString()
  mode?: 'online' | 'in-person';

  @IsOptional()
  @IsString()
  notes?: string;

  @IsOptional()
  @IsUUID()
  clientId?: string;

  @IsOptional()
  @IsUUID()
  programId?: string;

  @IsOptional()
  @IsArray()
  tagIds?: string[];
}
