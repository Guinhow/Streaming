import { useNavigate } from "react-router-dom";
import "../styles/VideoCard.css";

export default function VideoCard({ video }) {
  const navigate = useNavigate();

  return (
    <div className="video-card" onClick={() => navigate(`/player/${video.id}`)}>
      <img src={video.thumbnail} alt={video.title} className="video-thumb" />
      <div className="video-info">
        <h4>{video.title}</h4>
      </div>
    </div>
  );
}