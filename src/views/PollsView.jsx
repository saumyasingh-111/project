import React, { useState, useEffect, useRef } from 'react';

const POLL_DURATION_MS = 24 * 60 * 60 * 1000;

export default function PollsView({ fitPollsState, pollVotes, getPollTimeLeft, castVote, addPoll, navigate, setSelectedAsset, rentalItems }) {
  const [showModal, setShowModal] = useState(false);
  const [pollTitle, setPollTitle] = useState('');
  // Map option id → the rental item it links to (for winner deep-link)
  const [winnerToast, setWinnerToast] = useState(null); // { pollTitle, winnerName, assetId }

  const handleCreate = e => {
    e.preventDefault();
    if (!pollTitle.trim()) return;
    addPoll(pollTitle.trim());
    setPollTitle('');
    setShowModal(false);
  };

  // Find the winning option of a closed poll (highest votes)
  const getWinner = (poll) => {
    if (!poll.options || poll.options.length === 0) return null;
    return poll.options.reduce((a, b) => (a.votes >= b.votes ? a : b));
  };

  const handleWinnerClick = (option) => {
    const assetId = option.linkedAssetId;
    if (!assetId || !rentalItems) return;
    const asset = rentalItems.find(a => String(a.id) === String(assetId));
    if (asset) {
      setSelectedAsset(asset);
      navigate('item-detail');
    } else {
      navigate('rentals');
    }
  };

  return (
    <div className="view-content animate-fade-in">
      <div className="view-header-row">
        <div className="view-header-inner">
          <div className="view-header">
            <h1>FitCheck Polls</h1>
            <p>Vote for the best style. Each poll expires in 24 hours.</p>
          </div>
          <button className="fab-add-btn" onClick={() => setShowModal(true)} title="Create a poll">+</button>
        </div>
      </div>

      <div className="polls-section">
        {fitPollsState.map(poll => {
          const timeLeft   = getPollTimeLeft(poll.expiresAt);
          const expired    = !timeLeft;
          const totalVotes = poll.options.reduce((s, o) => s + o.votes, 0);
          const winner     = expired ? getWinner(poll) : null;

          return (
            <div key={poll.id} className="poll-item">
              <div className="poll-header-row">
                <h2 className="poll-title">{poll.title}</h2>
                <span className={`poll-timer ${expired ? 'expired' : ''}`}>
                  {expired ? '🔒 Poll Closed' : `⏱ ${timeLeft}`}
                </span>
              </div>

              {/* Winner banner */}
              {expired && winner && (
                <div className="poll-winner-banner">
                  <span>🏆 Winner: <strong>{winner.name}</strong></span>
                  {winner.linkedAssetId && (
                    <button className="winner-rent-btn" onClick={() => handleWinnerClick(winner)}>
                      Rent this fit →
                    </button>
                  )}
                </div>
              )}

              {poll.options.length === 0 && (
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '8px' }}>No outfit options added yet.</p>
              )}

              <div className="poll-grid-three">
                {poll.options.map(option => {
                  const pct    = totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
                  const voted  = pollVotes[poll.id] === option.id;
                  const isWinner = expired && winner && winner.id === option.id;

                  return (
                    <div key={option.id}
                      className={`poll-option-card ${voted ? 'voted' : ''} ${expired ? 'poll-expired-card' : ''} ${isWinner ? 'poll-winner-card' : ''}`}
                      onClick={() => !expired && castVote(poll.id, option.id)}>
                      <div className="poll-image-container">
                        {option.image
                          ? <img src={option.image} alt={option.name} className="poll-image" />
                          : <div className="poll-image-placeholder">👗</div>
                        }
                        <div className="poll-overlay"></div>
                        <div className="vibe-text"><h3>VIBE CHECK</h3><p>{option.vibe}</p></div>
                        {isWinner && <div className="winner-crown">🏆</div>}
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
                        {/* Deep-link button on winning option */}
                        {isWinner && option.linkedAssetId ? (
                          <button className="winner-rent-inline-btn" onClick={e => { e.stopPropagation(); handleWinnerClick(option); }}>
                            🛍️ Rent this fit in Marketplace
                          </button>
                        ) : (
                          <button className={`confirm-btn ${voted ? 'voted-btn' : ''}`} disabled={expired}>
                            {expired ? (voted ? '✓ Your Vote' : `${pct}%`) : (voted ? '✓ Voted!' : `Vote for ${option.name}`)}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Poll Modal */}
      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-surface" style={{ width: '400px' }}>
            <div className="modal-title-row">
              <h2>Create a FitCheck Poll</h2>
              <button className="modal-close-x" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleCreate}>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>Poll Question</label>
              <input
                type="text" className="search-input" style={{ width: '100%', marginBottom: '16px' }}
                placeholder="e.g. Which fit for the Freshers Night?"
                value={pollTitle} onChange={e => setPollTitle(e.target.value)} required
              />
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                ⏱ This poll will automatically close after <strong>24 hours</strong>.
              </p>
              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="confirm-btn">Create Poll</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
