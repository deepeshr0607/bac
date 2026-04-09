export default function Step4Photos({ data, update }) {
  const handleImages = (e) => {
    const files = Array.from(e.target.files || []);
    const previews = files.map(f => ({ name: f.name, url: URL.createObjectURL(f), size: f.size }));
    update({ images: [...data.images, ...previews] });
    e.target.value = '';
  };

  const handleVideos = (e) => {
    const files = Array.from(e.target.files || []);
    const vids = files.map(f => ({ name: f.name, url: URL.createObjectURL(f), size: f.size }));
    update({ videos: [...data.videos, ...vids] });
    e.target.value = '';
  };

  const removeImage = (idx) => {
    update({ images: data.images.filter((_, i) => i !== idx) });
  };

  const removeVideo = (idx) => {
    update({ videos: data.videos.filter((_, i) => i !== idx) });
  };

  return (
    <div className="msf-step">
      <h2 className="msf-step-title">Photos & Videos</h2>
      <p className="msf-step-desc">Add photos to attract more buyers. Properties with photos get 5x more views!</p>

      <div className="msf-field">
        <label className="msf-label">Property Images</label>
        <div className="msf-upload-zone">
          <input type="file" accept="image/*" multiple onChange={handleImages} id="img-upload" className="msf-file-input" />
          <label htmlFor="img-upload" className="msf-upload-label">
            <span className="msf-upload-icon">📷</span>
            <span className="msf-upload-text">Click to upload images</span>
            <span className="msf-upload-hint">JPG, PNG up to 10MB each</span>
          </label>
        </div>
        {data.images.length > 0 && (
          <div className="msf-preview-grid">
            {data.images.map((img, i) => (
              <div key={i} className="msf-preview-item">
                <img src={img.url} alt={img.name} />
                <button className="msf-preview-remove" onClick={() => removeImage(i)}>×</button>
                <span className="msf-preview-name">{img.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="msf-field">
        <label className="msf-label">Videos (Optional)</label>
        <div className="msf-upload-zone">
          <input type="file" accept="video/*" multiple onChange={handleVideos} id="vid-upload" className="msf-file-input" />
          <label htmlFor="vid-upload" className="msf-upload-label">
            <span className="msf-upload-icon">🎬</span>
            <span className="msf-upload-text">Click to upload videos</span>
            <span className="msf-upload-hint">MP4, MOV up to 50MB each</span>
          </label>
        </div>
        {data.videos.length > 0 && (
          <div className="msf-video-list">
            {data.videos.map((v, i) => (
              <div key={i} className="msf-video-item">
                <span>🎬 {v.name}</span>
                <button className="msf-preview-remove" onClick={() => removeVideo(i)}>×</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
