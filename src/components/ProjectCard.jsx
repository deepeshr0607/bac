export default function ProjectCard({ project }) {
  return (
    <div className="project-card-dash">
      <div className="project-card-header">
        <div>
          <h3>{project.name}</h3>
          <p className="project-location">📍 {project.location}</p>
        </div>
        <span className="status-badge status-progress">Active</span>
      </div>
      <div className="project-details">
        <div className="detail-item">
          <span className="detail-label">Budget</span>
          <span className="detail-value">{project.budget}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Timeline</span>
          <span className="detail-value">{project.timeline}</span>
        </div>
      </div>
    </div>
  );
}
