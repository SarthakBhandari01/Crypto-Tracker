import axios from "../helpers/axiosInstance";

export async function fetchCoinData(id) {
  try {
    const response = await axios.get(`/coins/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error in Fetch coin data", error);
    return null;
  }
}
