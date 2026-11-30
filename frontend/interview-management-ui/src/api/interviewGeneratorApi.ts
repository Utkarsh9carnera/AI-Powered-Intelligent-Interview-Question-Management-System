import api from "../services/api";

const analyzeJobDescription = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post(
        "/api/InterviewGenerator/analyze",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

export default {
    analyzeJobDescription,
};