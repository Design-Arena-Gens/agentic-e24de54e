'use client';
import { useState } from 'react';

const promptCategories = {
  creative: [
    "Write a story about a world where everyone's dreams become reality at midnight",
    "Describe a conversation between the sun and the moon during an eclipse",
    "Imagine a society where emotions are tradeable commodities",
    "Create a character who can taste colors and hear textures",
    "Write about a library where books write themselves based on readers' thoughts"
  ],
  philosophical: [
    "If you could ask one question that would be answered with absolute certainty, what would it be?",
    "What does it mean to be truly free in a world of infinite choices?",
    "How would society change if everyone could see 24 hours into their own future?",
    "What responsibility do we have to versions of ourselves in parallel universes?",
    "If consciousness could be transferred, would the copy be you?"
  ],
  technical: [
    "Design a system that could detect and prevent all software bugs before deployment",
    "How would you build a search engine for dreams?",
    "Create an algorithm that generates perfectly balanced RPG character classes",
    "Design a programming language where code writes itself based on test cases",
    "How would you architect a global real-time translation system for all human languages?"
  ],
  personal: [
    "What skill do you wish you had started learning 10 years ago?",
    "Describe your ideal day from morning to night without any constraints",
    "What would you do if you had unlimited resources but only 6 months to live?",
    "What advice would you give to your 18-year-old self?",
    "If you could master any field of knowledge instantly, which would you choose and why?"
  ],
  challenge: [
    "Build something useful with only 100 lines of code",
    "Create a game that can be played with just one button",
    "Design a product that solves a problem you experienced today",
    "Write a short story using only dialogue, no narration",
    "Make art using only circles and triangles"
  ]
};

export default function Home() {
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [category, setCategory] = useState('');

  const generatePrompt = (selectedCategory = null) => {
    const cat = selectedCategory || Object.keys(promptCategories)[Math.floor(Math.random() * Object.keys(promptCategories).length)];
    const prompts = promptCategories[cat];
    const prompt = prompts[Math.floor(Math.random() * prompts.length)];
    setCurrentPrompt(prompt);
    setCategory(cat);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        maxWidth: '800px',
        width: '100%',
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '3rem',
          textAlign: 'center',
          marginBottom: '30px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 'bold'
        }}>
          Prompt Generator
        </h1>

        {currentPrompt ? (
          <div style={{
            background: '#f7f7f7',
            padding: '30px',
            borderRadius: '15px',
            marginBottom: '30px',
            minHeight: '150px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <div style={{
              fontSize: '0.8rem',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              color: '#764ba2',
              fontWeight: 'bold',
              marginBottom: '15px'
            }}>
              {category}
            </div>
            <p style={{
              fontSize: '1.5rem',
              lineHeight: '1.6',
              color: '#333',
              margin: 0
            }}>
              {currentPrompt}
            </p>
          </div>
        ) : (
          <div style={{
            background: '#f7f7f7',
            padding: '60px 30px',
            borderRadius: '15px',
            marginBottom: '30px',
            textAlign: 'center',
            color: '#999',
            fontSize: '1.2rem'
          }}>
            Click a button below to generate a prompt
          </div>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '15px',
          marginBottom: '20px'
        }}>
          {Object.keys(promptCategories).map(cat => (
            <button
              key={cat}
              onClick={() => generatePrompt(cat)}
              style={{
                padding: '15px 20px',
                fontSize: '1rem',
                fontWeight: '600',
                textTransform: 'capitalize',
                border: 'none',
                borderRadius: '10px',
                background: category === cat ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#e0e0e0',
                color: category === cat ? 'white' : '#333',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: category === cat ? '0 4px 15px rgba(102, 126, 234, 0.4)' : 'none'
              }}
              onMouseOver={(e) => {
                if (category !== cat) {
                  e.target.style.background = '#d0d0d0';
                }
              }}
              onMouseOut={(e) => {
                if (category !== cat) {
                  e.target.style.background = '#e0e0e0';
                }
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          onClick={() => generatePrompt()}
          style={{
            width: '100%',
            padding: '20px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
          }}
        >
          🎲 Random Prompt
        </button>
      </div>
    </div>
  );
}
