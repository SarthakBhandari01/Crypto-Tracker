import { useParams } from "react-router-dom";
import parse from "html-react-parser";
import PageLoader from "../components/PageLoader/PageLoader.jsx";
import CoinInfoContainer from "../components/CoinInfo/CoinInfoContainer.jsx";
import useFetchCoin from "../hooks/useFetchCoin.js";

function CoinDetailsPage() {
  const { coinId } = useParams();
  const { isLoading, isError, coin, currency } = useFetchCoin(coinId);
  if (isLoading) {
    return <PageLoader />;
  }

  if (isError) {
    return (
      <div className="text-center text-error mt-10">
        Error: Something went wrong
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-base-100">
      <div className="md:w-1/3 w-full flex flex-col items-center mt-6 md:mt-0 border-r border-base-300 bg-base-200 p-6 shadow-lg">
        <img
          src={coin?.image?.large}
          alt={coin?.name}
          className="h-52 w-52 mb-5 rounded-full shadow-md"
        />
        <h1 className="text-4xl font-bold mb-3 text-primary">{coin?.name}</h1>
        <p className="w-full px-6 py-4 text-justify text-base-content leading-relaxed">
          {parse(coin?.description?.en || "Description not available.")}
        </p>
        <div className="w-full flex flex-col md:flex-row md:justify-between items-center mt-6 gap-6">
          <div className="flex items-center">
            <h2 className="text-lg font-semibold text-secondary">Rank:</h2>
            <span className="ml-2 text-lg text-base-content">
              {coin?.market_cap_rank}
            </span>
          </div>
          <div className="flex items-center">
            <h2 className="text-lg font-semibold text-accent">
              Current Price:
            </h2>
            <span className="ml-2 text-lg text-base-content">
              {coin?.market_data?.current_price[currency] || "N/A"}
            </span>
          </div>
        </div>
      </div>

      <div className="md:w-2/3 w-full p-6 bg-base-200 shadow-lg">
        <CoinInfoContainer coinId={coinId} />
      </div>
    </div>
  );
}

export default CoinDetailsPage;
