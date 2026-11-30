export interface QuestionMetadata {
  id: string;
  type: string;
  value: string;
  description: string;
}

export interface Question {
  id: string;

  title: string;

  description: string;

  answer: string;

  codeExample?: string;

  organization: string;

  manager: string;

  programmingLanguage: string;

  framework: string;

  concept: string;

  difficulty: string;

  library: string;

  // Metadata associated with the question
  metadata?: QuestionMetadata[];

  isActive: boolean;

  createdBy: string;

  createdByName: string;

  createdAt: string;

  updatedAt?: string;
}