// src/pages/Home.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

// ======= CONTACT FORM COMPONENT =======
function SimpleContactForm() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState(null);
    const [sending, setSending] = useState(false);

    const onSubmit = (e) => {
        e.preventDefault();

        const trimmedEmail = (email || "").trim();
        const trimmedMessage = (message || "").trim();
        if (!trimmedEmail || !trimmedMessage) {
            setStatus("Please enter both email and message.");
            setTimeout(() => setStatus(null), 2500);
            return;
        }

        // UI: show sending state
        setSending(true);
        setStatus("Opening your mail client...");

        // build mailto
        const subject = encodeURIComponent("Portfolio message");
        const body = encodeURIComponent(`Email: ${trimmedEmail}\n\n${trimmedMessage}`);
        const mailto = `mailto:nk.rifat47@gmail.com?subject=${subject}&body=${body}`;

        console.log("Attempting mailto:", mailto);

        // Try to open mail client
        // Using location.href is typical — it should open the mail client if configured
        window.location.href = mailto;

        // After a short delay, show fallback instructions if mail client didn't open
        // (We can't reliably detect whether it opened, so we provide a helpful message)
        const fallbackTimer = setTimeout(() => {
            setSending(false);
            setStatus(
                "If nothing opened: your browser may not have a default mail app. " +
                "You can copy this email address and send manually: nk.rifat47@gmail.com"
            );
        }, 1500);

        // remove the fallback message after some time so UI resets
        const clearTimer = setTimeout(() => {
            setStatus(null);
            clearTimeout(fallbackTimer);
        }, 8000);

        // cleanup (optional)
        return () => {
            clearTimeout(fallbackTimer);
            clearTimeout(clearTimer);
        };
    };

    return (
        <form className="simple-contact-form" onSubmit={onSubmit} aria-live="polite">
            <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                    className="form-control"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={sending}
                />
            </div>

            <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                    className="form-control"
                    rows="4"
                    placeholder="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    disabled={sending}
                />
            </div>

            <div className="d-flex align-items-center gap-3">
                <button type="submit" className="btn btn-primary" disabled={sending}>
                    {sending ? "Opening..." : "Submit"}
                </button>

                {status && (
                    <div
                        className="status-text"
                        role="status"
                        style={{ color: "rgba(255,255,255,0.9)", maxWidth: 760 }}
                    >
                        {status}
                    </div>
                )}
            </div>
        </form>
    );
}



export default function Home() {
    return (
        <>
            {/* ================= HOME SECTION ================= */}
            <section className="home-section container py-5">

                <div className="row align-items-center">

                    {/* LEFT SIDE CONTENT */}
                    <div className="col-lg-7">

                        <p className="welcome-text">
                            Welcome to My Personal Portfolio <span className="emoji">😊</span>
                        </p>

                        <h1 className="hero-title">
                            I'm <span className="hero-name">MD Nowazesh Kobir Rifat</span>
                        </h1>

                        <h4 className="hero-subtitle">Web Application Penetration Tester</h4>

                        {/* SOCIAL ICONS */}
                        <div className="social-icons mt-4 d-flex align-items-center gap-3">

                            <a href="https://github.com/NKRifat47" target="_blank" rel="noreferrer">
                                <img src="/assets/github.svg" alt="GitHub" className="social-icon" />
                            </a>

                            <a href="https://www.facebook.com/share/1CvXejMjZk/" target="_blank" rel="noreferrer">
                                <img src="/assets/facebook.svg" alt="Facebook" className="social-icon" />
                            </a>

                            <a href="https://x.com/NkRifat47" target="_blank" rel="noreferrer">
                                <img src="/assets/x.svg" alt="X" className="social-icon" />
                            </a>

                            {/* LinkedIn: put linkedin.svg into public/assets/ */}
                            <a href="https://www.linkedin.com/in/nowazesh-kobir-rifat-785501310/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                                <img src="/assets/linkedin.svg" alt="LinkedIn" className="social-icon linkedin" />
                            </a>

                        </div>

                        {/* BUTTONS */}
                        <div className="mt-4 d-flex gap-3">
                            <a
                                className="btn btn-primary custom-btn"
                                href="https://drive.google.com/file/d/1QkF-utm1osb44LVqV7weeqVdKXdmzvzs/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Resume
                            </a>

                            <a
                                className="btn btn-primary custom-btn"
                                href="https://drive.usercontent.google.com/download?id=1QkF-utm1osb44LVqV7weeqVdKXdmzvzs&export=download&authuser=0&confirm=t&uuid=6209643a-6098-4be0-a8bf-9f0806bf20e1&at=ALWLOp5KD24IgZOpXK_nV7fKx1i7:1763671105807"
                                download
                            >
                                Download Resume
                            </a>

                        </div>
                    </div>

                    {/* RIGHT SIDE IMAGE */}
                    <div className="col-lg-5 text-center mt-5 mt-lg-0">
                        <div className="profile-wrap">
                            <img
                                src="/assets/PP2.jpg"
                                alt="Profile"
                                className="hero-image"
                            />
                        </div>
                    </div>

                </div>
            </section>

            {/* ================= ABOUT SECTION ================= */}
            <section id="about" className="about-section container py-5">

                <h2 className="about-title text-center mb-5">About Me</h2>

                <div className="about-content">

                    <p>
                        My name is <span className="about-highlight">MD Nowazesh Kobir Rifat</span>.
                        I am a cybersecurity enthusiast from Bangladesh who spends most of the day
                        learning, practicing, and exploring web security. My journey into the world
                        of programming began with C language, and later I explored C++, Java, Python, GO and
                        backend technologies while improving my logical and problem-solving skills.
                    </p>

                    <p>
                        Over time, I discovered my passion for cybersecurity and web application
                        penetration testing. I focus on identifying vulnerabilities, testing APIs,
                        analyzing authentication flaws, and strengthening application security using
                        industry-standard tools and methodologies.
                    </p>

                    <p>
                        I also develop backend systems using Golang and enjoy
                        building secure, scalable APIs. As a learner, I constantly push myself
                        to grow, improve, and master different aspects of web technology and
                        cybersecurity.
                    </p>

                    <p>
                        I love solving problems, learning new skills, and exploring new technology.
                        My goal is simple — keep improving every day. Thank you ❤️
                    </p>

                </div>
            </section>

                  {/* ================= SKILLS SECTION ================= */}
            <section id="skills" className="skills-section container py-5 mt-5">
           <h2 className="section-title text-center mb-5">Skills</h2>

           <div className="skills-grid">
          {/* Repeat these cards for each skill - update src and label as needed */}
          <div className="skill-card">
            <img src="/assets/skills/kali-linux-seeklogo.png" alt="Kali" />
            <div className="skill-label">Kali Linux</div>
          </div>

          <div className="skill-card">
            <img src="/assets/skills/nmap.svg" alt="nmap" />
            <div className="skill-label">NMAP</div>
          </div>

          <div className="skill-card">
            <img src="/assets/skills/nessus.svg" alt="nessus" />
            <div className="skill-label">Nessus</div>
          </div>

          <div className="skill-card">
            <img src="/assets/skills/metasploit.png" alt="metasploit" />
            <div className="skill-label">Metasploit</div>
          </div>

          <div className="skill-card">
            <img src="/assets/skills/burpsuite.svg" alt="burpsuite" />
            <div className="skill-label">Burp Suite</div>
          </div>

          <div className="skill-card">
            <img src="/assets/skills/hydra.png" alt="hydra" />
            <div className="skill-label">Hydra</div>
          </div>

          <div className="skill-card">
            <img src="/assets/skills/wireshark.png" alt="wireshark" />
            <div className="skill-label">Wireshark</div>
          </div>

          <div className="skill-card">
            <img src="/assets/skills/dirbuster.png" alt="dirbuster" />
            <div className="skill-label">Dirbuster</div>
          </div>

          <div className="skill-card">
            <img src="/assets/skills/nikto-logo.svg" alt="nikto" />
            <div className="skill-label">Nikto</div>
          </div>

          <div className="skill-card">
            <img src="/assets/skills/autopsy.svg" alt="autopsy" />
            <div className="skill-label">Autospy</div>
          </div>

           </div>
          </section>

            {/* ===== Projects Section (safe to paste below Skills) ===== */}

            <section id="projects" style={{ marginBottom: "40px" }}>
                <div className="section-title">
                    <h2>Projects</h2>
                </div>

                <div className="grid">

                    {/* Project 1 */}
                    <div className="card">
                        <img
                            className="icon"
                            src="assets\projects\project1.png"
                            alt="Project 1"
                        />
                        <div className="title">Penetration Testing</div>
                        <div className="sub">A Report Of Web Application Penetration Test</div>

                        <div style={{ marginTop: "14px", display: "flex", justifyContent: "center" }}>
                            <a
                                className="btn"
                                href="https://drive.google.com/file/d/1zoWw-eRCMSzlS7_pjtih64lW_VvsQvSo/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Project
                            </a>
                        </div>
                    </div>

                    {/* Project 2 */}
                    <div className="card">
                        <img
                            className="icon"
                            src="assets\projects\project2.png"
                            alt="Project 2"
                        />
                        <div className="title">Reconnaissance Report</div>
                        <div className="sub">A Reconnaissance Report Of "OWASP WebGoat"</div>

                        <div style={{ marginTop: "14px", display: "flex", justifyContent: "center" }}>
                            <a
                                className="btn"
                                href="https://drive.google.com/file/d/15Eg1nNtCxNT8G_zroQOHkajXSwkn1BSK/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Project
                            </a>
                        </div>
                    </div>

                    {/* Project 3 */}
                    <div className="card">
                        <img
                            className="icon"
                            src="assets\projects\project3.png"
                            alt="Project 3"
                        />
                        <div className="title">Vulnerability Assessment</div>
                        <div className="sub">A Vulnerability Assessment Of "Metasploitable"</div>

                        <div style={{ marginTop: "14px", display: "flex", justifyContent: "center" }}>
                            <a
                                className="btn"
                                href="https://drive.google.com/file/d/1F-t0nYOs2DaDXfNwODPOrDvZdZD7UV__/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Project
                            </a>
                        </div>
                    </div>

                </div>
            </section>
            
            <section id="contact" className="container py-5">
                <div className="row align-items-start">

                    {/* Left Side Contact Info */}
                    <div className="col-md-4 mb-4">
                        <h3 className="mb-4">Contact</h3>
                        <ul className="list-unstyled">
                            <li className="mb-3">
                                <strong>Location:</strong><br /> Mirpur-10, Dhaka, Bangladesh
                            </li>
                            <li className="mb-3">
                                <strong>WhatsApp:</strong><br /> +8801737947972
                            </li>
                            <li className="mb-3">
                                <strong>Email:</strong><br /> nk.rifat47@gmail.com
                            </li>
                            <li className="mb-3">
                                <strong>Phone:</strong><br /> +8801737947972
                            </li>
                        </ul>
                    </div>

                    {/* Vertical Divider */}
                    <div className="col-md-1 d-none d-md-flex justify-content-center">
                        <div style={{ width: 1, height: 140, background: "rgba(255,255,255,0.15)" }} />
                    </div>

                    {/* Right Form */}
                    <div className="col-md-7">
                        <SimpleContactForm />
                    </div>
                </div>
            </section>

            {/* ================= FOOTER ================= */}
            <footer className="site-footer">
                <p>Copyright © 2025 - All rights reserved by MD Nowazesh Kobir Rifat</p>
            </footer>


        </>
    );
}
