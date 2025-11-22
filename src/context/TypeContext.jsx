// src/context/TypeContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';

const TypeContext = createContext();

export function TypeProvider({ children }) {
    const STORE = 'pf_portfolio_type';
    const [type, setType] = useState(() => localStorage.getItem(STORE) || 'cyber');

    useEffect(() => {
        localStorage.setItem(STORE, type);
    }, [type]);

    return (
        <TypeContext.Provider value={{ type, setType }}>
            {children}
        </TypeContext.Provider>
    );
}

export function usePortfolioType() {
    return useContext(TypeContext);
}
