
const API_BASE_URL = "http://127.0.0.1:8000/api/quiz";

export const generateQuiz = async (data) => {

  const response = await fetch(
    `${API_BASE_URL}/generate`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to generate quiz");
  }

  return response.json();
};

export const uploadDocument = async (formData) => {

  const response = await fetch(
    `${API_BASE_URL}/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("Failed to upload document");
  }

  return response.json();
};

