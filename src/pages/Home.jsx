import React, { useState } from "react";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import Profile from "../components/Profile";
import RepoCard from "../components/RepoCard";
import LanguageStats from "../components/LanguageStats";

function Home() {

  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [languages, setLanguages] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchUser = async (username) => {

    try {

      setLoading(true);
      setError("");
      setUser(null);
      setRepos([]);
      setLanguages([]);

      // Get developer profile
      const userResponse = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}`,
        {
          headers: {
            Accept: "application/vnd.github+json",
          },
        }
      );

      if (userResponse.status === 404) {
        throw new Error("Developer not found. Check the username.");
      }

      if (userResponse.status === 403) {
        throw new Error("GitHub API rate limit reached. Try again later.");
      }

      if (!userResponse.ok) {
        throw new Error("Unable to retrieve developer information.");
      }

      const userData = await userResponse.json();

      setUser(userData);

      // Get public repositories
      const repoResponse = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
        {
          headers: {
            Accept: "application/vnd.github+json",
          },
        }
      );

      if (!repoResponse.ok) {
        throw new Error("Unable to retrieve repositories.");
      }

      const repoData = await repoResponse.json();

      setRepos(repoData);

      // Count programming languages
      const languageCounts = {};

      repoData.forEach((repo) => {

        if (repo.language) {
          languageCounts[repo.language] =
            (languageCounts[repo.language] || 0) + 1;
        }

      });

      const total = Object.values(languageCounts)
        .reduce((sum, count) => sum + count, 0);

      const languageData = Object.entries(languageCounts)
        .map(([name, count]) => ({
          name,
          count,
          percentage: total
            ? (count / total) * 100
            : 0,
        }))
        .sort((a, b) => b.count - a.count);

      setLanguages(languageData);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="app-container">

      <Navbar />

      <main id="home">

        <section className="hero">

          <span className="hero-label">
            <i className="bi bi-code-slash"></i>
            DEVELOPER DISCOVERY
          </span>

          <h1>
            Discover <span>Developers</span>
          </h1>

          <p>
            Explore GitHub profiles, discover repositories
            and learn about developers' programming languages.
          </p>

          <SearchBar
            onSearch={searchUser}
            loading={loading}
          />

        </section>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Searching GitHub...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            <i className="bi bi-exclamation-circle"></i>
            {error}
          </div>
        )}

        {!user && !loading && !error && (

          <div className="welcome-section">
            <i className="bi bi-github"></i>
            <h2>Find Your Next Developer</h2>
            <p>
              Enter a GitHub username above to explore
              their developer profile.
            </p>
          </div>

        )}

        {user && !loading && (

          <div className="dashboard">

            <Profile user={user} />

            <LanguageStats languages={languages} />

            <section className="repositories-section" id="repositories">

              <div className="section-heading">
                <div>
                  <h2>Public Repositories</h2>
                  <p>Explore the developer's projects.</p>
                </div>

                <span>{repos.length} Repositories</span>
              </div>

              {repos.length > 0 ? (

                <div className="repos-grid">

                  {repos.map((repo) => (

                    <RepoCard
                      key={repo.id}
                      repo={repo}
                    />

                  ))}

                </div>

              ) : (

                <p className="empty-language">
                  No public repositories found.
                </p>

              )}

            </section>

            <button
              className="back-button"
              onClick={() => {
                setUser(null);
                setRepos([]);
                setLanguages([]);
                setError("");
              }}
            >
              <i className="bi bi-arrow-left"></i>
              Search Another Developer
            </button>

          </div>

        )}

      </main>

      <footer className="footer">

        <h2>
          DEV<span>FINDER</span>
        </h2>

        <p>
          Discover developers. Explore code. Connect with the community.
        </p>

        <small>
          © 2026 DEVFINDER. All Rights Reserved. <br />Designed & Developed by MBQ © 2026
        </small>

      </footer>

    </div>

  );

}

export default Home;