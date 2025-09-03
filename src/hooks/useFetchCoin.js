import { useQuery } from "react-query";
import { fetchCoinDetails } from "../Services/fetchCoinDetails.js";
import currencyStore from "../state/store.js";

function useFetchCoin(coinId) {
  const { currency } = currencyStore();

  const {
    data: coin,
    isLoading,
    isError,
  } = useQuery(["coin", coinId], () => fetchCoinDetails(coinId), {
    staleTime: 1000 * 60 * 2,
    cacheTime: 1000 * 60 * 5,
  });

  return {
    currency,
    isError,
    isLoading,
    coin,
  };
}

export default useFetchCoin;
