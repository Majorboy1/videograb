import { useState } from "react";
import "./App.css";
import VideoGrab from "./components/VideoGrab";
import { downloadVideoAPI } from "./utils/api";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [downloadError, setDownloadError] = useState(null);

  const handleDownload = async (data) => {
    try {
      setIsLoading(true);
      setDownloadError(null);

      console.log("Initiating download:", { url: data.url, quality: data.quality });

      const result = await downloadVideoAPI(data.url, data.quality);

      console.log("Download link received:", result);

      if (!result.downloadUrl) {
        throw new Error("The server did not return a download URL.");
      }

      const link = document.createElement("a");
      link.href = result.downloadUrl;
      link.download = result.filename || `video.${result.format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        alert(`Download started: ${result.filename || "video"}`);
      }, 500);
    } catch (error) {
      console.error("Download error:", error);
      setDownloadError(error.message || "Download failed. Please try again.");
      alert(`Download failed: ${error.message || "Unknown error"}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <VideoGrab onDownload={handleDownload} />

      {isLoading && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(8, 12, 20, 0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            style={{
              textAlign: "center",
              color: "#00ffb4",
              fontSize: "1.2rem",
              fontFamily: "'DM Mono', 'Courier New', monospace",
            }}
          >
            <div style={{ marginBottom: "1rem" }}>Processing download...</div>
            <div
              style={{
                width: 100,
                height: 4,
                background: "rgba(0,255,180,0.1)",
                borderRadius: 2,
                overflow: "hidden",
                margin: "0 auto",
              }}
            >
              <div
                style={{
                  height: "100%",
                  background: "linear-gradient(90deg, #00ffb4, #00c896)",
                  borderRadius: 2,
                  animation: "pulse 1.5s ease-in-out infinite",
                }}
              />
            </div>
          </div>

          <style>{`
            @keyframes pulse {
              0%, 100% { width: 0%; }
              50% { width: 100%; }
            }
          `}</style>
        </div>
      )}

      {downloadError && (
        <div
          style={{
            position: "fixed",
            bottom: 20,
            left: 20,
            right: 20,
            padding: "1rem",
            background: "rgba(255, 77, 77, 0.1)",
            border: "1px solid #ff4d4d",
            borderRadius: 8,
            color: "#ff6b6b",
            fontFamily: "'DM Mono', 'Courier New', monospace",
            fontSize: "0.9rem",
            zIndex: 9998,
          }}
        >
          Alert: {downloadError}
        </div>
      )}
    </div>
  );
}

export default App;
