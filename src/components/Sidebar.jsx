import React from 'react';

export default function Sidebar({ currentUser, currentView, sidebarOpen, unreadCount, myRequestsCount, navigate, onLogout }) {
  const initial = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : '?';

  return (
    <nav className={`dashboard-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="brand-dot"></div>
        <h2>CampusAura</h2>
      </div>

      {/* User card — clickable to go to profile */}
      <button className="sidebar-user-card" onClick={() => navigate('profile')} title="Edit your profile">
        <span className="sidebar-user-avatar">
          {currentUser.avatar
            ? <img src={currentUser.avatar} alt="avatar" className="sidebar-avatar-img" />
            : initial
          }
        </span>
        <div className="sidebar-user-text">
          <p className="sidebar-user-name">{currentUser.name}</p>
          <p className="sidebar-user-sub">{currentUser.hostel || 'Campus Network'}</p>
        </div>
        <span className="sidebar-edit-icon" title="Edit profile">✏️</span>
      </button>

      {/* Nav links */}
      <div className="nav-menu">
        <p className="sidebar-label">DISCOVER</p>
        <button className={`nav-link ${currentView === 'events' ? 'active' : ''}`} onClick={() => navigate('events')}>
          <span>📅</span> Explore Events
        </button>
        <button className={`nav-link ${currentView === 'rentals' ? 'active' : ''}`} onClick={() => navigate('rentals')}>
          <span>🛍️</span> Rental Marketplace
        </button>
        <button className={`nav-link ${currentView === 'sneaker-bids' ? 'active' : ''}`} onClick={() => navigate('sneaker-bids')}>
          <span>👟</span> Sneaker Bidding
        </button>
        <button className={`nav-link ${currentView === 'polls' ? 'active' : ''}`} onClick={() => navigate('polls')}>
          <span>✨</span> FitCheck Polls
        </button>

        <p className="sidebar-label">ACCOUNT</p>
        <button className={`nav-link ${currentView === 'profile' ? 'active' : ''}`} onClick={() => navigate('profile')}>
          <span>👤</span> My Profile
        </button>
        <button className={`nav-link ${currentView === 'lender' ? 'active' : ''}`} onClick={() => navigate('lender')}>
          <span>🏪</span> Lender Portal
        </button>
        <button className={`nav-link ${currentView === 'requests' ? 'active' : ''}`} onClick={() => navigate('requests')}>
          <span>📦</span> My Requests
          {myRequestsCount > 0 && <span className="nav-badge">{myRequestsCount}</span>}
        </button>
        <button className={`nav-link ${currentView === 'notifications' ? 'active' : ''}`} onClick={() => navigate('notifications')}>
          <span>🔔</span> Notifications
          {unreadCount > 0 && <span className="nav-badge">{unreadCount}</span>}
        </button>
        <button className={`nav-link ${currentView === 'suggestions' ? 'active' : ''}`} onClick={() => navigate('suggestions')}>
          <span>💡</span> Suggestions & Help
        </button>
      </div>

      {/* Footer */}
      <div className="sidebar-footer">
        <button className="logout-btn" onClick={onLogout}>⏏ Logout</button>
      </div>
    </nav>
  );
}
