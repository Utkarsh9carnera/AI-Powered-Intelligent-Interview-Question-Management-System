import axios from "axios";

const API_BASE_URL =
  "https://ai-powered-intelligent-interview.onrender.com/api/v1/Spreadsheet";

export const getImportedQuestions = async (
  page: number,
  pageSize: number
) => {
  const response = await axios.get(
    `${API_BASE_URL}/imported-questions`,
    {
      params: {
        page,
        pageSize,
      },
    }
  );

  return response.data;
};

export const getImportedQuestionById = async (
  id: string
) => {
  const response = await axios.get(
    `${API_BASE_URL}/imported-questions/${id}`
  );

  return response.data;
};

export const updateImportedQuestion = async (
  id: string,
  data: any
) => {
  const response = await axios.put(
    `${API_BASE_URL}/imported-questions/${id}`,
    data
  );

  return response.data;
};

export const deleteImportedQuestion = async (
  id: string
) => {
  const response = await axios.delete(
    `${API_BASE_URL}/imported-questions/${id}`
  );

  return response.data;
};