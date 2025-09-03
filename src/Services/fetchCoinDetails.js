import axios from "../helpers/axiosInstance.js";

export async function fetchCoinDetails(id) {
  try {
    const response = await axios.get(`/coins/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error in Fetch coin data", error);
    return null;
  }
}
