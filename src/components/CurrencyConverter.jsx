import { useEffect, useState } from "react";

function CurrencyConverter({ total }) {
  const [currency, setCurrency] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (total === 0) {
      setConvertedAmount(0);
      return;
    }

    const fetchRate = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`https://open.er-api.com/v6/latest/USD`);

        const data = await response.json();

        const rate = data.rates[currency];

        const converted = total * rate;

        setConvertedAmount(converted.toFixed(2));
      } catch (err) {
        setError("Could not fetch exchange rate.");
      } finally {
        setLoading(false);
      }
    };

    fetchRate();
  }, [currency, total]);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Currency Converter</h2>

     <div className="relative">

  <select
    value={currency}
    onChange={(e) => setCurrency(e.target.value)}
    className="w-full bg-white text-black rounded-2xl py-4 pl-5 pr-14 outline-none appearance-none"
  >
    <option value="INR">INR - Indian Rupee</option>
    <option value="EUR">EUR - Euro</option>
    <option value="GBP">GBP - British Pound</option>
    <option value="JPY">JPY - Japanese Yen</option>
  </select>

  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
  ▼
</span>

</div>

      {loading && <p className="text-gray-300">Loading exchange rate...</p>}

      {error && <p className="text-red-400">{error}</p>}

      {!loading && !error && (
        <div className="bg-[#8BC53F] text-[#0B1220] rounded-2xl p-4 pr-10 mt-4">
          <p className="font-medium mb-1">Converted Total</p>

          <h3 className="text-3xl font-bold">
            {currency}: {convertedAmount}
          </h3>
        </div>
      )}
    </div>
  );
}

export default CurrencyConverter;
