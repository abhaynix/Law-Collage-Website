"use client";
import React, { useState } from 'react';
import '../committee.css';

const antiRaggingMembers2025 = [
    { sr: 1, name: "DR. ANJULA S. CHOWBE", designation: "CHAIRPERSON", email: "anjulachowbe@gmail.com" },
    { sr: 2, name: "MS. SAKSHI BABU PRATHAMSHETTY", designation: "CO-ORDINATOR (IQAC)", email: "prathamshettysakshi111@gmail.com" },
    { sr: 3, name: "SHRI. FATE PURUSHOTTAM JAGANNATH", designation: "IN-CHARGE", email: "pjfate96@gmai.lcom" },
    { sr: 4, name: "SHRI. AMOL BHALCHANDRA NAGAWADE", designation: "MANAGEMENT REPRESENTATIVE", email: "er.amol1841988@gmail.com" },
    { sr: 5, name: "SMT. JADHAV SAVITA YURAJ", designation: "MEMBER 1", email: "savitajadhav060@gmail.com" },
    { sr: 6, name: "MS. ASHWINI SOMWANSHI", designation: "MEMBER 2", email: "ashwinis@gmail.com" },
];

const antiRaggingMembers2026 = [
    { sr: 1, name: "DR. ANJULA S. CHOWBE", designation: "CHAIRPERSON", email: "s.snlcprincipal@gmail.com" },
    { sr: 2, name: "MS. RUPALI DNYANESHWARAO GOLE", designation: "CO-ORDINATOR (IQAC)", email: "rupgole0511@gmail.com" },
    { sr: 3, name: "SHRI. FATE PURUSHOTTAM JAGANNATH", designation: "IN-CHARGE", email: "pjfate96@gmail.com" },
    { sr: 4, name: "SHRI. AMOL BHALCHANDRA NAGAWADE", designation: "MANAGEMENT REPRESENTATIVE", email: "er.amol1841988@gmail.com" },
    { sr: 5, name: "SMT. JADHAV SAVITA YURAJ", designation: "MEMBER 1", email: "savitajadhav060@gmail.com" },
    { sr: 6, name: "DR. DIPALI VITTHALRAO JAWALE", designation: "MEMBER 2", email: "drdipali.morey@gmail.com" },
];

const AntiRagging = () => {
    const [activeYear, setActiveYear] = useState('2026-27');
    const membersByYear = {
        '2026-27': antiRaggingMembers2026,
        '2025-26': antiRaggingMembers2025,
    };
    const activeMembers = membersByYear[activeYear];

    return (
        <div className="committee-detail-page">
            <div className="committee-header">
                <h1>Anti-Ragging Cell</h1>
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
                                    <tr key={`-`}>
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
                                <div className="member-card" key={`-`}>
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
                    background-color: var(--color-surface-muted);
                    padding: 2rem;
                    font-family: Arial, sans-serif;
                }

                .committee-header {
                    text-align: center;
                    margin-bottom: 3rem;
                    padding: 2rem;
                    background: linear-gradient(135deg, var(--color-navy-900) 0%, var(--color-navy-800) 100%);
                    color: white;
                    border-radius: 10px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }

                .committee-header h1 {
                    font-size: 2.5rem;
                    margin: 0;
                    font-weight: 600;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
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
                    color: var(--color-navy-900);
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
                    background-color: var(--color-navy-900);
                    border-radius: 2px;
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
                    color: var(--color-ink);
                }

                .members-table th {
                    background-color: var(--color-navy-900);
                    color: white;
                    font-weight: 600;
                }

                .members-table td {
                    background-color: #fff;
                    border-top: 1px solid var(--color-border);
                }

                .members-table tr:nth-child(even) td {
                    background-color: var(--color-surface-muted);
                }

                .members-table tr:hover td {
                    background-color: var(--color-navy-50);
                    transition: background-color 0.3s ease;
                }

                @media (max-width: 768px) {
                    .members-table thead {
                        display: none;
                    }

                    .members-table,
                    .members-table tbody,
                    .members-table tr,
                    .members-table td {
                        display: block;
                        width: 100%;
                    }

                    .members-table tr {
                        margin-bottom: 1rem;
                        border: 1px solid #ccc;
                        border-radius: 8px;
                        padding: 1rem;
                        background-color: #fff;
                    }

                    .members-table td {
                        text-align: right;
                        position: relative;
                        padding-left: 50%;
                    }

                    .members-table td::before {
                        content: attr(data-label);
                        position: absolute;
                        left: 1rem;
                        width: 45%;
                        padding-right: 1rem;
                        font-weight: bold;
                        text-align: left;
                        color: var(--color-navy-900);
                    }
                }
            `}</style>
        </div>
    );
};

export default AntiRagging;
