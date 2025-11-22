// src/components/TeamCard.jsx
import React from 'react';

export default function TeamCard({ name, role, img }) {
    return (
        <div className="team-card text-center sr">
            <div className="team-img mb-2">
                {img ? <img src={img} alt={name} /> : <div className="avatar-placeholder-sm" />}
            </div>
            <h6 className="mb-0">{name}</h6>
            <small className="text-muted">{role}</small>
        </div>
    );
}
