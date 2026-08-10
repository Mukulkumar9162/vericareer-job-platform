import React from "react";
import Icon from "../common/Icon/Icon";
import "./SearchBar.css";
export default function SearchBar({ query, setQuery, location, setLocation }) {
  return (
    <div className="searchbar glass">
      <label>
        <Icon name="search" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Job title, skills or company"
        />
      </label>
      <label>
        <Icon name="pin" />
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location or remote"
        />
      </label>
    </div>
  );
}
