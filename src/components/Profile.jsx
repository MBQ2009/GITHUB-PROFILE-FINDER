import React from "react";

const Profile = ({ user }) => {
  return (
    <section className="profile-card" id="profile">

      <div className="profile-top">

        <img
          src={user.avatar_url}
          alt={user.login}
          className="avatar"
        />

        <div className="profile-info">

          <h2>{user.name || user.login}</h2>

          <a
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
          >
            @{user.login}
          </a>

          <p>{user.bio || "No biography available."}</p>

        </div>

        <a
          href={user.html_url}
          target="_blank"
          rel="noreferrer"
          className="view-profile"
        >
          View Profile
          <i className="bi bi-arrow-up-right"></i>
        </a>

      </div>

      <div className="profile-location">

        {user.location && (
          <span>
            <i className="bi bi-geo-alt"></i>
            {user.location}
          </span>
        )}

        {user.company && (
          <span>
            <i className="bi bi-building"></i>
            {user.company}
          </span>
        )}

        {user.blog && (
          <span>
            <i className="bi bi-link-45deg"></i>
            <a
              href={
                user.blog.startsWith("http")
                  ? user.blog
                  : `https://${user.blog}`
              }
              target="_blank"
              rel="noreferrer"
            >
              Website
            </a>
          </span>
        )}

        <span>
          <i className="bi bi-calendar3"></i>
          Joined {new Date(user.created_at).getFullYear()}
        </span>

      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <i className="bi bi-folder"></i>
          <p>Repositories</p>
          <h2>{user.public_repos}</h2>
        </div>

        <div className="stat-card">
          <i className="bi bi-people"></i>
          <p>Followers</p>
          <h2>{user.followers.toLocaleString()}</h2>
        </div>

        <div className="stat-card">
          <i className="bi bi-person-plus"></i>
          <p>Following</p>
          <h2>{user.following.toLocaleString()}</h2>
        </div>

        <div className="stat-card">
          <i className="bi bi-chat-square-text"></i>
          <p>Public Gists</p>
          <h2>{user.public_gists}</h2>
        </div>

      </div>

    </section>
  );
};

export default Profile;