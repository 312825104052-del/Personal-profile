function Filter({ category, setCategory }) {
  return (
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
    >
      <option value="All">All</option>
      <option value="Technology">Technology</option>
      <option value="Health">Health</option>
      <option value="Travel">Travel</option>
    </select>
  );
}

export default Filter;