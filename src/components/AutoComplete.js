import { useState, useRef } from "react";
import useApidata from "./CustomHook";

export default function AutoComplete() {
  const [input, setInput] = useState("");
  const [filterData, setFilterData] = useState([]);
  const [noMatch, setNoMatch] = useState("");

  const apiData = useApidata();

  const handleInput = (e) => {
    const value = e.target.value;

    setInput(value);
    debounceFilter(value);
  };
  const debounceTimer = useRef(null);

  function debounce(fun, delay) {
    return function (...args) {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(() => {
        fun.apply(this, args);
      }, delay);
    };
  }
  const debounceFilter = debounce(handleFilter, 500);

  function handleFilter(value) {
    if (!value) return setFilterData([]);
    if (!apiData) return;
    let result = apiData.filter((item) =>
      item.title.toLowerCase().includes(value.toLowerCase())
    );
    setFilterData(result);
    if (result.length <= 0) {
      setNoMatch("No Matches Found");
    }
    // console.log(filterData);
  }

  function handleFilterInput(item) {
    setInput(item.title); // ✅ fills input with selected title
    setFilterData([]); // ✅ hides suggestions after selection
    setNoMatch(false);
  }

  return (
    <div className="justify-center flex gap-4 items-center flex-col mt-20">
      <p>AutoComplete</p>
      <input
        type="text"
        value={input}
        className="border border-black"
        onChange={handleInput}
      />
      {filterData && filterData.length > 0 ? (
        filterData.map((item, index) => (
          <div key={index} onClick={() => handleFilterInput(item)}>
            {item.title}
          </div>
        ))
      ) : (
        <div>{noMatch}</div>
      )}
    </div>
  );
}
