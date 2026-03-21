import React from 'react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Loader from '../components/common/Loader';
import { useLeaderboard } from '../hooks/useLeaderboard';
import { useAuth } from '../hooks/useAuth';
import './LeaderboardPage.css';

const LeaderboardPage = () => {
    const { leaderboard, loading, error } = useLeaderboard(50);
    const { user } = useAuth();

    return (
        <div className="page-wrapper">
            <Navbar />
            <div className="leaderboard-page">
                <div className="container">
                    <h1 className="page-title">🏆 Leaderboard</h1>
                    <p className="page-subtitle">Top contributors in the SkillSwap community</p>

                    {loading && <div className="text-center p-xl"><Loader /></div>}
                    {error && <div className="alert alert-error">{error}</div>}

                    {!loading && (
                        <div className="leaderboard-table glass-card">
                            <div className="table-header">
                                <div className="rank-col">Rank</div>
                                <div className="user-col">User</div>
                                <div className="points-col">Points</div>
                                <div className="collabs-col">Collaborations</div>
                            </div>
                            {leaderboard.map((entry, index) => (
                                <div
                                    key={entry._id || entry.userId}
                                    className={`table-row ${entry._id === user?.id || entry.userId === user?.id ? 'current-user' : ''}`}
                                >
                                    <div className="rank-col">
                                        <span className={`rank-badge ${index < 3 ? `rank-${index + 1}` : ''}`}>
                                            {index < 3 ? ['🥇', '🥈', '🥉'][index] : `#${index + 1}`}
                                        </span>
                                    </div>
                                    <div className="user-col">
                                        <div className="user-info">
                                            <div className="user-name">{entry.displayName}</div>
                                            <div className="user-college">{entry.college}</div>
                                        </div>
                                    </div>
                                    <div className="points-col">
                                        <span className="points-value">⭐ {entry.totalPoints || 0}</span>
                                    </div>
                                    <div className="collabs-col">
                                        <span>{entry.collaborationCount || 0}</span>
                                    </div>
                                </div>
                            ))}

                            {leaderboard.length === 0 && !loading && (
                                <div className="empty-state">
                                    <p>No data available yet. Start collaborating to make it to the leaderboard!</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default LeaderboardPage;
