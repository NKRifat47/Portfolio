// src/components/PricingCard.jsx
import React from 'react';

export default function PricingCard({ name, price, items = [], highlight }) {
    return (
        <div className={`card pricing-card h-100 ${highlight ? 'highlight' : ''} sr`}>
            <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="mb-0">{name}</h5>
                    <div className="price fs-4 fw-bold">${price}</div>
                </div>
                <ul className="list-unstyled text-muted mb-4">
                    {items.map((it, i) => <li key={i}>• {it}</li>)}
                </ul>
                <div className="mt-auto">
                    <button className={`btn ${highlight ? 'btn-primary' : 'btn-outline-light'}`}>Purchase</button>
                </div>
            </div>
        </div>
    );
}
