// import axios from 'axios';

// const API_URL = "http://localhost:8080/api";

// // 1. Get all Learning Paths (Home Page)
// export const getLearningPaths = async () => {
//     const response = await axios.get(`${API_URL}/paths`);
//     return response.data;
// };

// // 2. Get Topic Details (Content Page)
// export const getTopicDetails = async (topicId) => {
//     const response = await axios.get(`${API_URL}/topics/${topicId}`);
//     return response.data;
// };

// // 3. Generate AI Quiz (AI Button)
// export const generateQuiz = async (topicName) => {
//     const response = await axios.post(`${API_URL}/quiz/generate`, { topic: topicName });
//     return response.data;
// };
import axios from 'axios';

const API_URL = "http://localhost:8080/api";

// 1. Saare Courses laane ke liye (Dashboard ke liye)
export const getLearningPaths = async () => {
    try {
        const response = await axios.get(`${API_URL}/paths`);
        return response.data;
    } catch (error) {
        console.error("Error fetching paths:", error);
        return [];
    }
};

// 2. Sidebar ke liye Course ka Structure laane ke liye
export const getPathById = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/paths/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching path details:", error);
        return null;
    }
};

// 3. Specific Topic ka Content laane ke liye
export const getTopicDetails = async (topicId) => {
    try {
        const response = await axios.get(`${API_URL}/topics/${topicId}`);
        return response.data;
    } catch (error) {
        console.error("Error fetching topic:", error);
        throw error;
    }
};

// 4. AI Quiz generate karne ke liye
export const generateQuiz = async (topicName) => {
    try {
        const response = await axios.post(`${API_URL}/quiz/generate`, { topic: topicName });
        return response.data;
    } catch (error) {
        console.error("Error generating quiz:", error);
        throw error;
    }


};


// AI Roadmap
export const getAiRoadmap = async (domain) => {
    try {
        const response = await axios.post(`${API_URL}/ai-learning/roadmap`, { domain });
        // Backend returns JSON string, parse it if needed
        return typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
    } catch (error) {
        console.error("Roadmap Error:", error);
        throw error;
    }
};

// AI Content
export const getAiTopicContent = async (topic) => {
    try {
        const response = await axios.post(`${API_URL}/ai-learning/content`, { topic });
        return typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
    } catch (error) {
        console.error("Content Error:", error);
        throw error;
    }
};