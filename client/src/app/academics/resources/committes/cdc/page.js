"use client";
import React, { useState } from 'react';

const cdcMembers2025 = [
    { sr: 1, name: "SHRI. RAJENDRA SHIVAJIRAO NAGAWADE", designation: "CHAIRPERSON OF THE MANAGEMENT", email: "tspshrigonda@gmail.com" },
    { sr: 2, name: "MS. SAKSHI BABU PRATHAMSHETTY", designation: "CO-ORDINATOR (IQAC)", email: "prathamshettysakshi111@gmail.com" },
    { sr: 3, name: "DR. ANJULA S. CHOWBE", designation: "HEAD OF DEPARTMENT", email: "anjulachowbe@gmail.com" },
    { sr: 4, name: "SMT. P D ZAGADE", designation: "LOCAL MEMBERS", email: "shindepinky23@gmail.com" },
    { sr: 5, name: "DR. ANJULA S. CHOWBE", designation: "PRINCIPAL", email: "anjulachowbe@gmail.com" },
    { sr: 6, name: "MR. KHAN SHOYEB SARFARAZ", designation: "SECRETARY OF COLLEGE STUDENTS' COUNCIL", email: "shoyebkhan202@gmail.com" },
    { sr: 7, name: "MRS. ANURADHA RAJENDRA NAGAWADE", designation: "SECRETARY OF THE MANAGEMENT", email: "anuradhanagawade@gmail.com" },
    { sr: 8, name: "SHRI. FATE PURUSHOTTAM JAGANNATH", designation: "TEACHERS", email: "pjfate96@gmail.com" },
    { sr: 9, name: "MS. SAKSHI BABU PRATHAMSHETTY", designation: "WOMEN TEACHERS", email: "prathamshettysakshi111@gmail.com" },
    { sr: 10, name: "SHRI. VAIBHAV S. INGAVALE", designation: "NON-TEACHING", email: "vaibhavingavale07@gmail.com" },
];

const cdcMembers2026 = [
    { sr: 1, name: "SHRI. RAJENDRA SHIVAJIRAO NAGAWADE", designation: "CHAIRPERSON OF THE MANAGEMENT", email: "tspshrigonda@gmail.com" },
    { sr: 2, name: "MRS. ANURADHA RAJENDRA NAGAWADE", designation: "SECRETARY OF THE MANAGEMENT", email: "anuradhanagawade@gmail.com" },
    { sr: 3, name: "MR. DIGVIJAY RAJENDRA NAGAWADE", designation: "LOCAL MEMBERS", email: "digvijay.nagawade@gmail.com" },
    { sr: 4, name: "DR. ANJULA S. CHOWBE", designation: "PRINCIPAL", email: "s.snlcprincipal@gmail.com" },
    { sr: 5, name: "MS. RUPALI DNYANESHWARAO GOLE", designation: "CO-ORDINATOR (IQAC)", email: "rupgole0511@gmail.com" },
    { sr: 6, name: "MR. FATE PURUSHOTTAM JAGANNATH", designation: "HEAD OF DEPARTMENT", email: "pjfate96@gmail.com" },
    { sr: 7, name: "DR. DIPALI VITTHALRAO JAWALE", designation: "WOMEN TEACHERS", email: "drdipali.morey@gmail.com" },
    { sr: 8, name: "MR. FATE PURUSHOTTAM JAGANNATH", designation: "TEACHERS", email: "pjfate96@gmail.com" },
    { sr: 9, name: "MR. KSHITIJ SHARAD SHITOLE", designation: "NON-TEACHING", email: "shitolekshitij096@gmail.com" },
    { sr: 10, name: "MR. VISHAL JALINDAR RANDIVE", designation: "SECRETARY OF COLLEGE STUDENT COUNCIL", email: "vishalrandive291@gmail.com" },
];

const CDC = () => {
    const [activeYear, setActiveYear] = useState('2026-27');
    const membersByYear = {
        '2026-27': cdcMembers2026,
        '2025-26': cdcMembers2025,
    };
    const activeMembers = membersByYear[activeYear];

    return (
        <div className="committee-detail-page">
            <div className="committee-header">
                <h1>College Development Committee (CDC)</h1>
            </div>
            <div className="committee-content">
                <section className="members">
                    <h2>Committee Members</h2>
                    <div className="year-tabs">
                        <button onClick={() => setActiveYear('2026-27')} className={activeYear === '2026-27' ? 'active' : ''}>2026-27</button>
                        <button onClick={() => setActiveYear('2025-26')} className={activeYear === '2025-26' ? 'active' : ''}>2025-26</button>
                    </div>
                    <div className="desktop-view">
                        <table className="members-table">
                            <thead>
                                <tr>
                                    <th>Sr No.</th>
                                    <th>Member Name</th>
                                    <th>Designation</th>
                                    <th>Email ID</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activeMembers.map((member) => (
                                    <tr key={member.sr ?? member.email ?? member.name}>
                                        <td data-label="Sr No.">{member.sr}</td>
                                        <td data-label="Member Name">{member.name}</td>
                                        <td data-label="Designation">{member.designation}</td>
                                        <td data-label="Email ID">{member.email}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="mobile-view">
                        <div className="member-cards">
                            {activeMembers.map((member) => (
                                <div className="member-card" key={member.sr ?? member.email ?? member.name}>
                                    <div className="card-row">
                                        <div className="card-label">Sr No.</div>
                                        <div className="card-value">{member.sr}</div>
                                    </div>
                                    <div className="card-row">
                                        <div className="card-label">Member Name</div>
                                        <div className="card-value">{member.name}</div>
                                    </div>
                                    <div className="card-row">
                                        <div className="card-label">Designation</div>
                                        <div className="card-value">{member.designation}</div>
                                    </div>
                                    <div className="card-row">
                                        <div className="card-label">Email ID</div>
                                        <div className="card-value">{member.email}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>

            <style jsx>{`
                .committee-detail-page {
                    min-height: 100vh;
                    background-color: #f8f9fa;
                    padding: 2rem;
                }

                .committee-header {
                    text-align: center;
                    margin-bottom: 3rem;
                    padding: 2rem;
                    background: #0b1f44;
                    color: white;
                    border-radius: 10px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }

                .committee-header h1 {
                    font-size: 2.5rem;
                    margin: 0;
                    font-weight: 600;
                }

                .committee-content {
                    max-width: 1200px;
                    margin: 0 auto;
                }

                .members {
                    background: white;
                    padding: 2rem;
                    border-radius: 10px;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
                }

                .members h2 {
                    color: #0b1f44;
                    margin-bottom: 1.5rem;
                    font-size: 1.8rem;
                    position: relative;
                }

                .members h2::after {
                    content: '';
                    position: absolute;
                    bottom: -8px;
                    left: 0;
                    width: 50px;
                    height: 3px;
                    background-color: #0b1f44;
                    border-radius: 2px;
                }

                .year-tabs {
                    display: flex;
                    gap: 0.5rem;
                    margin-bottom: 1.5rem;
                }

                .year-tabs button {
                    padding: 0.6rem 1.5rem;
                    border: 1px solid #0b1f44;
                    background: white;
                    color: #0b1f44;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 1rem;
                    font-weight: 600;
                    transition: background-color 0.3s ease;
                }

                .year-tabs button:hover {
                    background: #e8eaf6;
                }

                .year-tabs button.active {
                    background: #0b1f44;
                    color: white;
                }

                .members-table {
                    width: 100%;
                    border-collapse: separate;
                    border-spacing: 0;
                    font-size: 1rem;
                    border-radius: 10px;
                    overflow: hidden;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
                }

                .members-table th,
                .members-table td {
                    padding: 1rem 1.2rem;
                    text-align: left;
                    color: #333;
                }

                .members-table th {
                    background-color: #0b1f44;
                    color: white;
                    font-weight: 600;
                }

                .members-table td {
                    background-color: #fff;
                    border-top: 1px solid #e0e0e0;
                }

                .members-table tr:nth-child(even) td {
                    background-color: #f6f8fc;
                }

                .members-table tr:hover td {
                    background-color: #e8eaf6;
                    transition: background-color 0.3s ease;
                }

                .mobile-view {
                    display: none;
                }

                .member-cards {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1rem;
                }

                .member-card {
                    border: 1px solid #e0e0e0;
                    border-radius: 8px;
                    overflow: hidden;
                    background-color: white;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
                }

                .card-row {
                    display: flex;
                    border-bottom: 1px solid #f0f0f0;
                }

                .card-row:last-child {
                    border-bottom: none;
                }

                .card-label {
                    width: 40%;
                    padding: 0.75rem;
                    background-color: #f6f8fc;
                    font-weight: bold;
                    color: #0b1f44;
                    border-right: 1px solid #e0e0e0;
                }

                .card-value {
                    width: 60%;
                    padding: 0.75rem;
                }

                @media (max-width: 768px) {
                    .committee-header h1 {
                        font-size: 1.8rem;
                    }

                    .desktop-view {
                        display: none;
                    }

                    .mobile-view {
                        display: block;
                    }

                    .members {
                        padding: 1rem;
                    }
                }
            `}</style>
        </div>
    );
};

export default CDC;
