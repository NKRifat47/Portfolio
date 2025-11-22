// src/pages/Backend.jsx
import React from "react";
import { Link } from "react-router-dom";



export default function Backend() {
    return (
        <main className="container py-5">
            {/* Small page navigation for backend-only */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h1 className="fw-bold" style={{ color: "var(--accent)" }}>Backend Developer (Golang)</h1>
                    <p className="mb-0" style={{ color: "rgba(230,238,247,0.9)" }}>
                        <h6>I build fast, secure, and scalable backend applications using Golang, PostgreSQL, and modern API development workflows.
                            My work focuses on writing clean code, designing efficient database structures, and testing APIs with Postman.
                        </h6>
                    </p>
                </div>
            </div>

            {/* ===== Backend Skills ===== */}
            <section id="backend-skills" className="mb-5">
                <h2 className="mb-3">Skills</h2>
                <div className="skills-grid">
                    {/* Example cards — replace with your own icons in public/assets */}
                    <div className="skill-card">
                        <img src="/assets/skills/backend/go.png" alt="Go (Golang)" />
                        <div className="skill-label">Go (Golang)</div>
                    </div>
                    <div className="skill-card">
                        <img src="/assets/skills/backend/postgreSQL.svg" alt="PostgreSQL" />
                        <div className="skill-label">PostgreSQL</div>
                    </div>
                    <div className="skill-card">
                        <img src="/assets/skills/backend/postman.svg" alt="Postman" />
                        <div className="skill-label">Postman</div>
                    </div>
                    <div className="skill-card">
                        <img src="/assets/skills/backend/vscode.png" alt="VS Code" />
                        <div className="skill-label">VS Code</div>
                    </div>
                    {/* add more skill-cards as needed */}
                </div>
            </section>

            {/* ===== Backend Projects ===== */}
            <section id="backend-projects" className="mb-5">
                <h2 className="mb-3"> Projects</h2>

                <div className="grid">
                    <div className="card">
                        <img className="icon" src="/assets/projects/backend1.jpg" alt="Backend project 1" />
                        <div className="title">Ecommerce Backend</div>
                        <div className="sub">Golang + PostgreSQL + JWT Authentication + Postman</div>
                        <div className="btn-wrapper" style={{ marginTop: 12 }}>
                            <a className="btn" href="https://drive.google.com/YOUR_BACKEND_PROJECT_LINK" target="_blank" rel="noopener noreferrer">
                                View Project
                            </a>
                        </div>
                    </div>

                    <div className="card">
                        {/* <img className="icon" src="/assets/projects/backend2.png" alt="Backend project 2" /> */}
                        <div className="title">Coming Soon...</div>
                        {/* <div className="sub">Microservice deployed with Docker Compose</div> */}
                        {/* <div className="btn-wrapper" style={{ marginTop: 12 }}>
                            <a className="btn" href="https://drive.google.com/YOUR_BACKEND_PROJECT_LINK2" target="_blank" rel="noopener noreferrer">
                                View Project
                            </a>
                        </div> */}
                    </div>

                    {/* Add more project cards */}
                </div>
            </section>
        </main>
    );
}
