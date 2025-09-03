import axios from "../helpers/axiosInstance.js";

export async function fetchCoinData(currency, page = 1) {
  try {
    const perPage = 20;
    const response = await axios.get(
      `/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=${perPage}&page=${page}`
    );
    return response.data;
  } catch (error) {
    console.error("Error in Fetch coin data", error);
    return null;
  }
}
