import axios from "../helpers/axiosInstance.js";

export async function fetchCoinHistoricData(
  id,
  interval,
  days,
  currency
) {
  try {
    const response = await axios.get(
      `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=${currency}&days=${days}&interval=${interval}`
    );
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
}
