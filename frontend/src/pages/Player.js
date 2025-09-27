import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getVideoById } from "../api/api";
import "../styles/Player.css";

export default function Player() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchVideo() {
      try {
        const data = await getVideoById(id);
        setVideo(data);
      } catch (err) {
        console.error("Erro ao carregar vídeo:", err);
        setError(true);
      }
    }
    fetchVideo();
  }, [id]);

  if (error) return <h2 className="loading">Erro ao carregar o vídeo.</h2>;
  if (!video) return <h2 className="loading">Carregando...</h2>;

  const isYouTube = video.url.includes("youtube.com") || video.url.includes("youtu.be");
  const videoId = isYouTube ? video.url.split("v=")[1]?.split("&")[0] : null;

  return (
    <div className="player-page">
      <h2 className="player-title">{video.title}</h2>

      <div className="player-wrapper">
        {isYouTube && videoId ? (
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoId}?controls=1`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : !isYouTube && video.url ? (
          <video
            width="100%"
            height="100%"
            controls
            autoPlay={false}
          >
            <source src={video.url.startsWith("/") ? `http://localhost:3000${video.url}` : video.url} type="video/mp4" />
            Seu navegador não suporta reprodução de vídeo.
          </video>
        ) : (
          <p>Vídeo não disponível.</p>
        )}
      </div>

      <p className="player-description">{video.description}</p>

      <button
        className="back-button"
        onClick={() => navigate("/dashboard")}
      >
        ⬅ Voltar
      </button>
    </div>
  );
}
