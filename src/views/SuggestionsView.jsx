import React from 'react';

export default function SuggestionsView({ suggestions, setSuggestions, suggestionForm, setSuggestionForm, suggestionVotes, setSuggestionVotes, submitSuggestion }) {
  return (
    <div className="view-content animate-fade-in">
      <div className="view-header" style={{ marginBottom: '28px' }}>
        <h1>Suggestions & Help Desk</h1>
        <p>Suggest new features, report issues, or ask the support team a question.</p>
      </div>

      {/* Submit form */}
      <div className="suggestion-form-box">
        <h3>Submit a Suggestion or Question</h3>
        <div className="sugg-type-tabs">
          <button className={`sugg-tab ${suggestionForm.type === 'suggestion' ? 'active' : ''}`} onClick={() => setSuggestionForm(f => ({ ...f, type: 'suggestion' }))}>💡 Suggestion</button>
          <button className={`sugg-tab ${suggestionForm.type === 'helpdesk' ? 'active' : ''}`} onClick={() => setSuggestionForm(f => ({ ...f, type: 'helpdesk' }))}>🎧 Help Desk</button>
        </div>
        <textarea
          className="review-textarea"
          style={{ marginTop: '12px' }}
          rows={3}
          placeholder={suggestionForm.type === 'suggestion' ? 'e.g. Add a dark mode option...' : 'e.g. How do I cancel a request?'}
          value={suggestionForm.text}
          onChange={e => setSuggestionForm(f => ({ ...f, text: e.target.value }))}
        />
        <button className="confirm-btn" style={{ marginTop: '12px', width: 'auto', padding: '10px 24px' }} onClick={submitSuggestion} disabled={!suggestionForm.text.trim()}>
          Submit
        </button>
      </div>

      {/* Suggestions list */}
      <h2 className="section-title" style={{ marginTop: '36px' }}>💡 Suggestions</h2>
      {suggestions.filter(s => s.type === 'suggestion').map(s => (
        <div key={s.id} className="suggestion-item">
          <div className="suggestion-body">
            <p className="suggestion-text">{s.text}</p>
            <p className="suggestion-meta">by {s.author} · {s.time}</p>
          </div>
          <button className="upvote-btn" onClick={() => {
            if (suggestionVotes[s.id]) return;
            setSuggestions(prev => prev.map(x => x.id === s.id ? { ...x, votes: x.votes + 1 } : x));
            setSuggestionVotes(prev => ({ ...prev, [s.id]: true }));
          }}>
            ▲ {s.votes}
          </button>
        </div>
      ))}

      {/* Help desk */}
      <h2 className="section-title" style={{ marginTop: '36px' }}>🎧 Help Desk</h2>
      {suggestions.filter(s => s.type === 'helpdesk').map(s => (
        <div key={s.id} className="helpdesk-item">
          <p className="helpdesk-question">Q: {s.text}</p>
          <p className="helpdesk-meta">by {s.author} · {s.time}</p>
          {s.answer ? (
            <p className="helpdesk-answer">✅ {s.answer}</p>
          ) : (
            <p className="helpdesk-pending">⏳ Awaiting response from support team.</p>
          )}
        </div>
      ))}
    </div>
  );
}
