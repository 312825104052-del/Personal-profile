import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";
import PostCard from "./components/PostCard";
import posts from "./data/posts.json";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredPosts = posts.filter((post) => {
    const matchSearch = post.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || post.category === category;

    return matchSearch && matchCategory;
  });

  return (
    <div className="App">
      <Header />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <br /><br />

      <Filter
        category={category}
        setCategory={setCategory}
      />

      <br /><br />

      {filteredPosts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
        />
      ))}
    </div>
  );
}

export default App;
