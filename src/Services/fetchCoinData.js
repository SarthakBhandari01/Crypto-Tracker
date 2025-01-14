import axios from "../helpers/axiosInstance";

export async function fetchCoinData() {
  try {
    const response = await axios.get("coins/markets?vs_currency=usd");
    return response;
  } catch (error) {
    console.error("Error in Fetch coin data", error);
    return null;
  }
}
