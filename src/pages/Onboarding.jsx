import React, { useState } from 'react';
import { Card, Btn, SectionTitle, Badge } from '../components/UI';

const STEPS = [
  { id: 1, title: 'Connect Your Accounts', desc: 'Link your social media profiles with one-click OAuth. Supports TikTok, Instagram, Facebook, X, LinkedIn, YouTube, Pinterest, and more.' },
  { id: 2, title: 'Set Your Brand Voice', desc: 'Upload 10+ past posts, a style guide, or PDFs. Our AI learns your exact tone and never deviates.' },
  { id: 3, title: 'Import Existing Data', desc: 'Import posts, analytics, and audiences from Buffer, Hootsuite, Sprout Social, or CSV.' },
  { id: 4, title: 'Choose Your Calendar', desc: 'Pick from 50+ industry templates or let AI generate a 30-day content plan tailored to your brand.' },
  { id: 5, title: 'Invite Your Team', desc: 'Add unlimited team members with granular roles: Owner, Manager, Editor, Viewer, Client.' },
];

export default function Onboarding({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState(new Set());

  const completeStep = (step) => {
    setCompletedSteps(prev => new Set([...prev, step]));
    if (step < STEPS.length) setCurrentStep(step + 1);
  };

  const allDone = completedSteps.size >= STEPS.length;

  return (
    <div style={{ minHeight: '100vh', background: '#020208', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
      <div style={{ maxWidth: 700, width: '100%' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 48, color: '#00ffcc', letterSpacing: 6, textShadow: '0 0 40px rgba(0,255,204,0.4)', marginBottom: 8 }}>
            GROKSOCIAL
          </div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', letterSpacing: 2 }}>
            JCAY x GRAVITY AND GLASS
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 8 }}>
            Let's set up your command center in 5 minutes
          </div>
        </div>

        {/* Progress */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 30 }}>
          {STEPS.map(s => (
            <div key={s.id} style={{
              flex: 1, height: 4, borderRadius: 2,
              background: completedSteps.has(s.id) ? '#00ffcc' : currentStep === s.id ? 'rgba(0,255,204,0.4)' : 'rgba(255,255,255,0.06)',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>

        {/* Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {STEPS.map(s => {
            const isDone = completedSteps.has(s.id);
            const isCurrent = currentStep === s.id;
            return (
              <Card
                key={s.id}
                accent={isDone ? '#22c55e' : isCurrent ? '#00ffcc' : null}
                style={{
                  borderLeft: isCurrent ? '4px solid #00ffcc' : isDone ? '4px solid #22c55e' : '4px solid transparent',
                  opacity: isCurrent || isDone ? 1 : 0.4,
                  transition: 'all 0.3s',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 6 }}>
                      <span style={{
                        width: 28, height: 28, borderRadius: '50%',
                        background: isDone ? '#22c55e' : isCurrent ? 'rgba(0,255,204,0.2)' : 'rgba(255,255,255,0.05)',
                        color: isDone ? '#000' : isCurrent ? '#00ffcc' : 'rgba(255,255,255,0.3)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: "'Bebas Neue',sans-serif", fontSize: 14,
                      }}>
                        {isDone ? '+' : s.id}
                      </span>
                      <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, color: isDone ? '#22c55e' : '#fff', letterSpacing: 1 }}>
                        {s.title}
                      </span>
                      {isDone && <Badge color="#22c55e">DONE</Badge>}
                    </div>
                    {isCurrent && (
                      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginLeft: 38, marginBottom: 12 }}>
                        {s.desc}
                      </div>
                    )}
                  </div>
                  {isCurrent && !isDone && (
                    <Btn accent="#00ffcc" onClick={() => completeStep(s.id)}>
                      {s.id === 1 ? 'CONNECT' : s.id === 2 ? 'UPLOAD' : s.id === 3 ? 'IMPORT' : s.id === 4 ? 'GENERATE' : 'INVITE'}
                    </Btn>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Skip / Complete */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 30 }}>
          {!allDone && (
            <Btn onClick={onComplete} style={{ color: 'rgba(255,255,255,0.4)' }}>SKIP SETUP</Btn>
          )}
          {allDone && (
            <Btn accent="#00ffcc" onClick={onComplete} style={{ padding: '16px 40px', fontSize: 14 }}>
              LAUNCH COMMAND CENTER
            </Btn>
          )}
        </div>
      </div>
    </div>
  );
}
