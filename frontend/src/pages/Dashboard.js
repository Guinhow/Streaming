import React, { useEffect, useState, useRef } from 'react';
import { fetchVideos, fetchCategories } from '../api/api';
import VideoCard from '../components/Videocard';
import Carousel from '../components/Carousel';
import Navbar from '../components/Navbar';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [videos, setVideos] = useState([]);
  const [featuredVideos, setFeaturedVideos] = useState([]);
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const rowRefs = useRef({}); 

  useEffect(() => {
    async function loadData() {
      const cats = await fetchCategories();
      setCategories(cats);

      const vids = await fetchVideos();
      setVideos(vids);

      setFeaturedVideos(vids.slice(0, 5));
    }

    loadData();
  }, []);

  const filteredVideos = videos.filter(v =>
    (filterCategory === 'all' || v.category?.name === filterCategory) &&
    v.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const scrollRow = (catId, direction) => {
    const row = rowRefs.current[catId];
    if (row) {
      row.scrollBy({ left: direction * 220, behavior: 'smooth' });
    }
  };

  return (
    <div>
      <Navbar
        categories={categories}
        onLogout={() => { localStorage.removeItem('token'); window.location.href = '/'; }}
        onSearch={setSearchTerm}
        onFilter={setFilterCategory}
      />

      <div className="dashboard-container">
        <Carousel videos={featuredVideos} />

        {categories
          .map(cat => {
            const videosInCat = filteredVideos.filter(video => video.category?.id === cat.id);
            return { ...cat, videos: videosInCat };
          })
          .filter(cat => cat.videos.length > 0) 
          .map(cat => {
            const showButtons = cat.videos.length > 4;

            return (
              <div key={cat.id} className="category-section">
                <h2>{cat.name}</h2>
                <div className="video-wrapper">
                  {showButtons && (
                    <button className="video-btn left" onClick={() => scrollRow(cat.id, -1)}>‹</button>
                  )}

                  <div className="video-container" ref={el => rowRefs.current[cat.id] = el}>
                    {cat.videos.map(video => (
                      <VideoCard key={video.id} video={video} />
                    ))}
                  </div>

                  {showButtons && (
                    <button className="video-btn right" onClick={() => scrollRow(cat.id, 1)}>›</button>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
