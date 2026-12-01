import { IsBoolean } from 'class-validator';

export class UpdateEvaluationOpenDto {
  @IsBoolean()
  evaluationOpen: boolean;
}
