import { useNavigate } from "react-router-dom";

function SearchItem({ coinData }) {
  const navigate = useNavigate();

  function handleCoinRedirect(coinId) {
    navigate(`/details/${coinId}`);
  }

  return (
    <li
      className="mb-2  w-full flex items-center justify-between cursor-pointer hover:bg-gray-600 rounded-lg"
      onClick={() => handleCoinRedirect(coinData.id)}
    >
      <div className="flex w-full items-center justify-between gap-3">
        <img
          src={coinData.large}
          alt={coinData.name}
          className="h-8 w-8 rounded-full"
        />
        <div>
          <p className="text-sm font-medium text-gray-500">{coinData.name}</p>
          <p className="text-xs text-gray-500 uppercase">{coinData.symbol}</p>
        </div>
        <p className="text-yellow-500 font-semibold text-sm">
          👑 {coinData.market_cap_rank}
        </p>
      </div>
    </li>
  );
}

export default SearchItem;
