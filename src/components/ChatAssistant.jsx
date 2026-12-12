import React, { useState } from 'react';

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [activeAnswer, setActiveAnswer] = useState(null);

  const options = [
    {
      id: 'about-ncc',
      label: 'About NCC',
      response: 'The National Cadet Corps is a Tri-Services Organization focused on grooming young citizens in unity, discipline, and selfless service.'
    },
    {
      id: 'air-wing',
      label: 'Air Wing',
      response: 'The NCC Air Wing provides specialized training in aviation principles, aeromodelling, drone flying, and airmanship.'
    },
    {
      id: 'training',
      label: 'Training',
      response: 'Training includes squad drill, safety-focused range firing, microlight aviation exposure, and structured camp exercises.'
    },
    {
      id: 'study-materials',
      label: 'Study Materials',
      response: 'Cadet examination syllabi, drill manuals, and drone safety guidelines can be searched and downloaded from the Study Materials section.'
    },
    {
      id: 'contact',
      label: 'Contact Information',
      response: 'Official unit contact numbers and coordinator details are marked with [ADD OFFICIAL INFORMATION] in the website footer.'
    }
  ];

  return (
    <div className="chat-assistant-widget">
      {open && (
        <div className="chat-panel">
          <div className="chat-panel-header">
            <span>NCC PORTAL ASSISTANT (UI)</span>
            <button
              onClick={() => setOpen(false)}
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1.2rem' }}
            >
              &times;
            </button>
          </div>
          <div className="chat-panel-body">
            <p className="chat-options-title">
              Welcome to the official NCC Portal Helper! Select a query topic below:
            </p>

            {options.map(opt => (
              <button
                key={opt.id}
                className="chat-option-btn"
                onClick={() => setActiveAnswer(opt.response)}
              >
                ❓ {opt.label}
              </button>
            ))}

            {activeAnswer && (
              <div className="chat-response">
                <strong>Information:</strong>
                <p style={{ marginTop: '4px' }}>{activeAnswer}</p>
              </div>
            )}
          </div>
        </div>
      )}

      <button
        className="chat-toggle"
        onClick={() => setOpen(!open)}
        title="Open NCC Portal Helper"
      >
        💬
      </button>
    </div>
  );
}
