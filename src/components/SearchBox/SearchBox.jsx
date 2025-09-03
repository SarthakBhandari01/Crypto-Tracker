import useFetchSearchData from "../../hooks/useFetchSearchData.js";

import SearchItem from "./SearchItem.jsx";

function SearchBox() {
  const { data, isError, isLoading, setSearchValue, error } =
    useFetchSearchData();

  return (
    <div className="animate-scale-x transition-transform duration-300 ease-in-out">
      <div className="dropdown dropdown-end">
        <input
          tabIndex={0}
          role="button"
          type="text"
          placeholder="Search"
          className="input input-bordered w-32 md:w-auto"
          onChange={(e) => setSearchValue(e.target.value)}
        />
        <ul
          tabIndex={0}
          className="dropdown-content menu bg-base-200 mt-3 rounded-box z-10  w-60  shadow"
        >
          {isLoading && (
            <span className="loading loading-dots loading-sm "></span>
          )}
          {isError && <span>{error}</span>}
          {data && data.length == 0 && <li>No Suggestion</li>}
          {data &&
            data?.map((item) => (
              <div className="" key={item.id}>
                <SearchItem coinData={item} />
              </div>
            ))}
        </ul>
      </div>
    </div>
  );
}

export default SearchBox;
