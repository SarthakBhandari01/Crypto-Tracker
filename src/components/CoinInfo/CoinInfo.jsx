import { CategoryScale } from "chart.js";
import Chart from "chart.js/auto";
import { Line } from "react-chartjs-2";
import Alert from "../Alert/Alert";

function CoinInfo({ historicData, days, currency, setDays, setCoinInterval }) {
  const chartDays = [
    { label: "24 Hours", value: 1 },
    { label: "7 Days", value: 7 },
    { label: "30 Days", value: 30 },
    { label: "90 Days", value: 90 },
    { label: "365 Days", value: 365 },
  ];
  Chart.register(CategoryScale);
  function handleDayChange(e) {
    const daySelected = Number(e.target.value);
    setCoinInterval(daySelected === 1 ? "" : "daily");
    setDays(daySelected);
  }

  if (
    !historicData ||
    !historicData.prices ||
    historicData.prices.length === 0
  ) {
    return <Alert message="No data available" type="warning" />;
  }

  return (
    <div className="flex flex-col justify-center items-center mt-6 p-6 w-full">
      <div className="h-[500px] w-full">
        <Line
          data={{
            labels: historicData.prices.map((coinPrices) => {
              const date = new Date(coinPrices[0]);
              const time =
                date.getHours() > 12
                  ? `${date.getHours() - 12}:${String(
                      date.getMinutes()
                    ).padStart(2, "0")} PM`
                  : `${date.getHours()}:${String(date.getMinutes()).padStart(
                      2,
                      "0"
                    )} AM`;
              return days === 1 ? time : date.toLocaleDateString();
            }),
            datasets: [
              {
                label: `Price (Past ${days} ${
                  days === 1 ? "Day" : "Days"
                }) in ${currency.toUpperCase()}`,
                data: historicData.prices.map((coinPrices) => coinPrices[1]),
                borderColor: "#4A90E2",
                backgroundColor: "rgba(74, 144, 226, 0.2)",
                fill: true,
              },
            ],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            elements: { point: { radius: 0 } },
          }}
        />
      </div>
      <div className="flex justify-center mt-5 w-full">
        <select
          className="select select-primary w-full max-w-xs"
          onChange={handleDayChange}
          defaultValue={days}
          aria-label="Select time range"
        >
          {chartDays.map((day, index) => (
            <option value={day.value} key={index}>
              {day.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default CoinInfo;
