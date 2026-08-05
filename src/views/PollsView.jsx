import React from 'react';

export default function PollsView({ fitPollsState, pollVotes, getPollTimeLeft, castVote }) {
  return (
    <div className="view-content animate-fade-in">
      <div className="view-header">
        <h1>FitCheck Polls</h1>
        <p>Vote for the best style. Each poll expires in 24 hours.</p>
      </div>
      <div className="polls-section">
        {fitPollsState.map(poll => {
          const timeLeft = getPollTimeLeft(poll.createdAt);
          const expired = !timeLeft;
          const totalVotes = poll.options.reduce((s, o) => s + o.votes, 0);
          return (
            <div key={poll.id} className="poll-item">
              <div className="poll-header-row">
                <h2 className="poll-title">{poll.title}</h2>
                <span className={`poll-timer ${expired ? 'expired' : ''}`}>
                  {expired ? '🔒 Poll Closed' : `⏱ ${timeLeft}`}
                </span>
              </div>
              <div className="poll-grid-three">
                {poll.options.map(option => {
                  const pct = totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
                  const voted = pollVotes[poll.id] === option.id;
                  return (
                    <div key={option.id} className={`poll-option-card ${voted ? 'voted' : ''} ${expired ? 'poll-expired-card' : ''}`}
                      onClick={() => !expired && castVote(poll.id, option.id)}>
                      <div className="poll-image-container">
                        <img src={option.image} alt={option.name} className="poll-image" />
                        <div className="poll-overlay"></div>
                        <div className="vibe-text"><h3>VIBE CHECK</h3><p>{option.vibe}</p></div>
                      </div>
                      <div className="poll-content">
                        <div className="card-labels">
                          <span className="style-tag">STYLE VOTE</span>
                          <span className="aura-tag">+10 AURA</span>
                        </div>
                        <h3>{option.name}</h3>
                        {(pollVotes[poll.id] || expired) && (
                          <div className="vote-bar-wrap">
                            <div className="vote-bar-fill" style={{ width: `${pct}%` }}></div>
                            <span className="vote-bar-label">{pct}% ({option.votes})</span>
                          </div>
                        )}
                        <button className={`confirm-btn ${voted ? 'voted-btn' : ''}`} disabled={expired}>
                          {expired ? (voted ? '✓ Your Vote' : `${pct}%`) : (voted ? '✓ Voted!' : `Vote for ${option.name}`)}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
