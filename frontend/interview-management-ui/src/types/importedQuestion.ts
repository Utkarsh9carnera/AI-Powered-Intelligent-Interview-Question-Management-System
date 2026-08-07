export interface ImportedQuestion {
  id: string;

  question: string;
  description: string;
  answer: string;
  codeExample: string;

  organization: string;
  manager: string;

  programmingLanguage: string;

  framework: string;
  concept: string;
  difficulty: string;
  library: string;

  sourceSpreadsheet: string;
  status: string;
  importedAt: string;
}