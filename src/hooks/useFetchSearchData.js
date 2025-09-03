import { useQuery } from "react-query";
import { fetchSearchData } from "../Services/fetchSearchData.js";
import { useState } from "react";

function useFetchSearchData() {
  const [searchValue, setSearchValue] = useState("");
  const { data, isLoading, isError, error } = useQuery(
    ["searchData", searchValue],
    () => fetchSearchData(searchValue),
    {
      staleTime: 1000 * 60 * 2,
      cacheTime: 1000 * 60 * 5,
    }
  );

  return {
    error,
    data,
    isError,
    isLoading,
    searchValue,
    setSearchValue,
  };
}

export default useFetchSearchData;
