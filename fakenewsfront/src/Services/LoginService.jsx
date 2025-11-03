import axios from 'axios';

const REGIS_URL = 'http://localhost:5000/api/auth/register'
const API_URL = "http://localhost:5000/api/auth"; // <-- change if your backend URL is different
export const registerNewUser = (user) => {
    return axios.post(REGIS_URL, user);
}

export const validateUser = async (username, password) => {
  try {
    const response = await axios.post(`${API_URL}/login`, {
      username,
      password,
    });

    // Extract token and user data
    const { token, user } = response.data;

    // Store token securely in localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    return response.data; // return whole data to component
  } catch (error) {
    console.error("Login error:", error.response?.data || error.message);
    throw error;
  }
};
