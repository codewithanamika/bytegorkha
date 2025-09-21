import React, { useState, useEffect } from "react";

function NewsFeed() {
  const [news, setNews] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://newsapi.org/v2/top-headlines?country=us&apiKey=8e42e072dbb243de93f41a833b961ecc")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data.articles)) {
          setNews(data.articles);
        }
      })
      .catch(err => console.log("Error:", err));
  }, []);

  const filteredNews = news.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <input
        type="text"
        placeholder="Search news..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="border p-2 w-150 mb-6 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredNews.map((item, i) => (
          <div
            key={i}
            className="border p-4 rounded-lg shadow hover:shadow-xl transition transform hover:-translate-y-1 bg-white"
          >
            {item.urlToImage && (
              <img
                src={item.urlToImage}
                alt={item.title}
                className="w-full h-48 object-cover rounded mb-3"
              />
            )}
            <h3 className="text-lg font-bold mb-2">{item.title}</h3>
            <p className="text-sm mb-2">{item.description}</p>
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 underline hover:text-black"
            >
              Read more
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NewsFeed;
