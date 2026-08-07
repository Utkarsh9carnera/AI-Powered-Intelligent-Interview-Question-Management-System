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

  isActive: boolean;

  createdBy: string;

  createdByName: string;

  createdAt: string;

  updatedAt?: string;
}