import PageLoader from "../PageLoader/PageLoader.jsx";
import Alert from "../Alert/Alert.jsx";
import CoinInfo from "./CoinInfo.jsx";
import useFetchCoinHistory from "../../hooks/usefetchCoinHistory.js";

function CoinInfoContainer({ coinId }) {
  const {
    historicData,
    isLoading,
    isError,
    setDays,
    setCoinInterval,
    days,
    currency,
  } = useFetchCoinHistory(coinId);
  
  if (isLoading) {
    return <PageLoader />;
  }
  if (isError) {
    return <Alert message="Error fetching data" type="error" />;
  }
  return (
    <CoinInfo
      historicData={historicData}
      setDays={setDays}
      currency={currency}
      days={days}
      setCoinInterval={setCoinInterval}
    />
  );
}

export default CoinInfoContainer;
