// components/Team.js
import React from 'react';
import '../styles/Team.css';

function Team() {
    const teamMembers = [
        { name: "Sarah Johnson", role: "CEO & Founder", exp: "15+ years in global recruitment", image: "👩‍💼" },
        { name: "Michael Chen", role: "International Director", exp: "Expert in visa & relocation", image: "👨‍💼" },
        { name: "Priya Sharma", role: "Local Placement Head", exp: "10+ years domestic hiring", image: "👩‍💻" },
        { name: "David Wilson", role: "Career Coach", exp: "Certified interview trainer", image: "🧑‍🏫" }
    ];

    return (
        <section className="team">
            <div className="container">
                <h2 className="section-title">Meet Our Experts</h2>
                <p className="section-subtitle">Dedicated professionals committed to your success</p>
                <div className="team-grid">
                    {teamMembers.map((member, index) => (
                        <div className="team-card" key={index}>
                            <div className="team-avatar">{member.image}</div>
                            <h3>{member.name}</h3>
                            <p className="team-role">{member.role}</p>
                            <p className="team-exp">{member.exp}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Team;