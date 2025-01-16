import { useState } from "react";
import { useQuery } from "react-query";
import { fetchCoinData } from "../../Services/fetchCoinData";
import { FaArrowDown, FaArrowUp } from "react-icons/fa";
import currencyStore from "../../state/store";
import { useNavigate } from "react-router-dom";
import PageLoader from "../../PageLoader/PageLoader";

function CoinTable() {
  const navigate = useNavigate();

  const { currency } = currencyStore();

  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error } = useQuery(
    ["coins", page, currency],
    () => fetchCoinData(currency, page),
    {
      cacheTime: 1000 * 60 * 5,
      staleTime: 1000 * 60 * 2,
    }
  );

  function handleCoinRedirect(id) {
    navigate(`/details/${id}`);
  }

  if (isLoading) {
    return <PageLoader />;
  }

  if (isError) {
    return (
      <div className="text-center text-xl text-red-500">
        Error: {error.message}
      </div>
    );
  }

  return (
    <div className="my-5 flex flex-col items-center gap-5 w-[80vw] mx-auto">
      <div className="w-full bg-yellow-500 text-black flex py-4 px-2 font-semibold justify-between">
        <div className="w-[30%] ">Coin</div>
        <div className="w-[25%] text-center">Price</div>
        <div className="w-[20%] text-center ">24h Change</div>
        <div className="w-[25%] text-center">Market Cap</div>
      </div>

      <div className="w-[80vw] flex flex-col">
        {data?.map((coin) => (
          <div
            onClick={() => handleCoinRedirect(coin.id)}
            key={coin.id}
            className="flex font-semibold justify-between bg-transparent text-white items-center py-4 px-2 border-b border-gray-700 cursor-pointer"
          >
            <div className="flex items-center gap-4 w-[30%]">
              <img
                src={coin.image}
                alt={coin.name}
                className="w-14 h-14 rounded-full"
                loading="lazy"
              />
              <div>
                <div className="text-lg font-semibold">{coin.name}</div>
                <div className="text-sm text-gray-400">
                  {coin.symbol.toUpperCase()}
                </div>
              </div>
            </div>

            <div className="w-[25%] text-center font-medium">
              {coin.current_price.toLocaleString()}
            </div>

            <div
              className={`w-[20%] text-center font-semibold flex gap-2  justify-center ${
                coin.price_change_percentage_24h >= 0
                  ? "text-green-500"
                  : "text-red-500"
              }`}
            >
              {coin.price_change_percentage_24h >= 0 ? (
                <FaArrowUp />
              ) : (
                <FaArrowDown />
              )}
              {coin.price_change_percentage_24h.toFixed(2)} %
            </div>

            <div className="w-[25%] text-center font-medium">
              {coin.market_cap.toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-6 justify-center items-center my-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="btn btn-primary text-white text-xl"
        >
          Prev
        </button>
        <span className="text-xl">Page {page}</span>
        <button
          onClick={() => setPage(page + 1)}
          className="btn btn-secondary text-white text-xl"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default CoinTable;
