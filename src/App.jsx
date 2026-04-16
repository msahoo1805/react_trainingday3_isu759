import React from 'react';
import './index.css';
import Header from './Header';
import Footer from './Footer';
import StatusCard from './StatusCard';
import { NavLink } from './NavigationLink';
import styled from 'styled-components';

const SectionTitle = styled.h3`
  margin-bottom: 15px;
  font-size: 1.25rem;
  font-weight: 600;
  color: #38bdf8; /* Nice light blue for headings */
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const Section = styled.section`
  background: rgba(255, 255, 255, 0.03);
  padding: 30px;
  border-radius: 16px;
  margin-bottom: 40px;
  border: 1px solid rgba(255, 255, 255, 0.05);
`;

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100vw', overflowX: 'hidden' }}>
      <Header />
      
      <main style={{ flex: 1, padding: '50px 20px', width: '100%', maxWidth: '900px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '40px', fontSize: '2rem', fontWeight: '800', textAlign: 'center', background: 'linear-gradient(to right, #38bdf8, var(--primary-color))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Day 03 Assignments
        </h2>
        
        <Section>
          <SectionTitle>Exercise 1: Basic Global Button</SectionTitle>
          <div style={{ padding: '10px 0' }}>
            <button className="btn">Get Started</button>
          </div>
        </Section>

        <Section>
          <SectionTitle>Exercise 2: Dynamic Status Component (styled-components)</SectionTitle>
          <div style={{ padding: '10px 0', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <StatusCard type="success" message="Database connection established successfully." />
            <StatusCard type="error" message="Failed to authenticate user credentials." />
          </div>
        </Section>

        <Section>
          <SectionTitle>Exercise 4: Responsive Navigation (styled-components)</SectionTitle>
          <p style={{ marginBottom: '20px', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
            Resize the window below 600px to see these links disappear. Hover to see the red effect!
          </p>
          <div style={{ display: 'flex', gap: '15px', background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px' }}>
            <NavLink href="#home">Home</NavLink>
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#pricing">Pricing</NavLink>
          </div>
        </Section>
        
        <Section style={{ textAlign: 'center' }}>
           <p style={{ color: 'rgba(255,255,255,0.7)' }}>Exercise 3 (Brand Primary Color) is demonstrated in the Header and Footer components above, using the CSS variable <code>--primary-color</code>.</p>
        </Section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
