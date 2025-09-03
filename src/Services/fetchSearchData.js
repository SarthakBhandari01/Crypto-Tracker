import axios from "../helpers/axiosInstance.js";

export async function fetchSearchData(searchValue) {
  try {
    if (searchValue == "") {
      return [];
    }
    const response = await axios.get(`/search?query=${searchValue}`);
    const data = response.data.coins;
    const coinsData = data.length > 7 ? data.slice(0, 7) : data;
    return coinsData;
  } catch (error) {
    console.error(error);
    return null;
  }
}
