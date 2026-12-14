import React, { useState } from "react";

const SearchBar = ({ onSearch, loading }) => {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username.trim()) {
      onSearch(username.trim());
    }
  };

  return (
    <form className="search-box" onSubmit={handleSubmit}>

      <i className="bi bi-search"></i>

      <input
        type="text"
        placeholder="Search GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Searching..." : "Search"}
      </button>

    </form>
  );
};

export default SearchBar;