import { Expose } from 'class-transformer';

export class EventEditionResponseDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  description: string;

  @Expose()
  callForPapersText: string;

  @Expose()
  partnersText: string;

  @Expose()
  location: string;

  @Expose()
  mapEmbedUrl: string | null;

  @Expose()
  startDate: Date;

  @Expose()
  endDate: Date;

  @Expose()
  submissionDeadline: Date;

  @Expose()
  isActive: boolean;

  @Expose()
  registrationOpen: boolean;

  @Expose()
  evaluationOpen: boolean;

  @Expose()
  isEvaluationRestrictToLoggedUsers: boolean;

  @Expose()
  presentationDuration: number;

  @Expose()
  presentationsPerPresentationBlock: number;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  @Expose()
  roomName: string[];

  constructor(partial: Partial<EventEditionResponseDto>) {
    Object.assign(this, partial);
  }
}
