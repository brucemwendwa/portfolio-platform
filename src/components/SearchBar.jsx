function SearchBar({ search, setSearch }) {
  function handleChange(e) {
    setSearch(e.target.value);
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search projects..."
        value={search}
        onChange={handleChange}
      />
    </div>
  );
}

export default SearchBar;
