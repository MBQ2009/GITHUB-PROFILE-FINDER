import React from "react";

const LanguageStats = ({ languages }) => {
  return (
    <section className="languages-section">

      <h2>
        <i className="bi bi-code-slash"></i>
        Programming Languages
      </h2>

      {languages.length > 0 ? (

        <div className="languages-list">

          {languages.map((language) => (

            <div className="language-item" key={language.name}>

              <div className="language-header">
                <span>{language.name}</span>
                <strong>{language.count} repos</strong>
              </div>

              <div className="language-bar">
                <div
                  className="language-progress"
                  style={{ width: `${language.percentage}%` }}
                ></div>
              </div>

            </div>

          ))}

        </div>

      ) : (

        <p className="empty-language">
          No programming language information available.
        </p>

      )}

    </section>
  );
};

export default LanguageStats;