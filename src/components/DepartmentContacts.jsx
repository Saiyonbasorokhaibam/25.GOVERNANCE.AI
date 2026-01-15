import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function DepartmentContacts() {
    const departments = [
        { name: 'Water Supply Department', phone: '1800-425-0001', email: 'water@city.gov.in', loc: 'Room 101, Municipal Office' },
        { name: 'Electricity Board (EB)', phone: '1912', email: 'support@tneb.org', loc: 'Power House Rd, Block C' },
        { name: 'Roads & Highways', phone: '044-2538-4567', email: 'highways@city.gov.in', loc: 'PWD Complex, Main Ave' },
        { name: 'Sanitation & Health', phone: '14420', email: 'sanitation@city.gov.in', loc: 'Health Wing, City Hospital' },
        { name: 'Police & Traffic Control', phone: '100 / 103', email: 'traffic@police.gov.in', loc: 'Commissioner Office' },
        { name: 'Fire & Rescue', phone: '101', email: 'firehelp@city.gov.in', loc: 'Central Fire Station' },
    ];

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 0' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', textAlign: 'center' }}>Official Department Contacts</h2>
            <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginBottom: '3rem' }}>
                Direct support lines for immediate assistance.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {departments.map((dept, index) => (
                    <div key={index} className="glass-card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ color: 'var(--color-primary)', marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
                            {dept.name}
                        </h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#333' }}>
                                <Phone size={18} color="var(--color-text-muted)" />
                                <span style={{ fontWeight: '600' }}>{dept.phone}</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#555' }}>
                                <Mail size={18} color="var(--color-text-muted)" />
                                <span>{dept.email}</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#555' }}>
                                <MapPin size={18} color="var(--color-text-muted)" />
                                <span style={{ fontSize: '0.9rem' }}>{dept.loc}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
