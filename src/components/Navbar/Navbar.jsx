import { MdCurrencyExchange } from "react-icons/md";
import currencyStore from "../../state/store.js";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import SearchBox from "../SearchBox/SearchBox.jsx";
import xmark from "../../assets/xmark.svg";
function Navbar() {
  const navigate = useNavigate();

  const { setCurrency } = currencyStore();

  const [searchBox, setSearchBox] = useState(false);

  function goToHome() {
    navigate("/");
  }
  return (
    <div className="navbar bg-base-100">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <MdCurrencyExchange className="h-6 w-6 " />
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 font-semibold text-sm rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            <li>
              <a onClick={() => setCurrency("usd")}>USD $</a>
            </li>
            <li>
              <a onClick={() => setCurrency("inr")}>INR ₹</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="navbar-center" onClick={goToHome}>
        <a className="btn btn-ghost text-xl">Crypto Tracker</a>
      </div>
      <div className="navbar-end flex gap-1 md:gap-4">
        {searchBox && <SearchBox />}
        <div className="grid place-content-center md:p-2">
          <button
            className="btn btn-ghost btn-circle"
            onClick={() => setSearchBox(!searchBox)}
          >
            {searchBox ? (
              <img className="h-[60%] w-[60%]" src={xmark} />
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
export default Navbar;
