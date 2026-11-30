import api from "../services/api";

export const uploadSpreadsheet = async (file: File) => {
  const formData = new FormData();

  formData.append("File", file);

  const response = await api.post(
    "/api/v1/Spreadsheet/upload",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const getAllSpreadsheets = async () => {
  const response = await api.get("/api/v1/Spreadsheet");

  return response.data;
};