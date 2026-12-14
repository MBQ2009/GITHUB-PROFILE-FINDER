import React from "react";

const RepoCard = ({ repo }) => {
  return (
    <div className="repo-card">

      <div className="repo-heading">

        <i className="bi bi-journal-code"></i>

        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
        >
          {repo.name}
        </a>

      </div>

      <p className="repo-description">
        {repo.description || "No description available."}
      </p>

      <div className="repo-info">

        {repo.language && (
          <span>
            <i className="bi bi-circle-fill language-dot"></i>
            {repo.language}
          </span>
        )}

        <span>
          <i className="bi bi-star"></i>
          {repo.stargazers_count}
        </span>

        <span>
          <i className="bi bi-diagram-2"></i>
          {repo.forks_count}
        </span>

      </div>

      <div className="repo-updated">
        Updated {new Date(repo.updated_at).toLocaleDateString()}
      </div>

    </div>
  );
};

export default RepoCard;