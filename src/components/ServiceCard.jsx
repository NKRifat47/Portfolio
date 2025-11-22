// src/components/ServiceCard.jsx
import React from 'react';

export default function ServiceCard({ title, text, icon }) {
    return (
        <div className="card service-card h-100 sr">
            <div className="card-body d-flex flex-column">
                <div className="service-icon mb-3">{icon || '🔒'}</div>
                <h5 className="card-title">{title}</h5>
                <p className="card-text text-muted flex-grow-1">{text}</p>
                <div className="mt-3">
                    <button className="btn btn-outline-light btn-sm">Read more</button>
                </div>
            </div>
        </div>
    );
}
