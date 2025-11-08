'use client';

import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('about');

  const sections = {
    about: {
      title: 'ChatGPT क्या है?',
      content: (
        <>
          <p>ChatGPT एक Artificial Intelligence (AI) आधारित चैटबॉट है जिसे OpenAI ने विकसित किया है। यह एक बड़े Language Model पर आधारित है जो मानव जैसी बातचीत कर सकता है।</p>
          <h3>मुख्य विशेषताएं:</h3>
          <ul>
            <li>प्राकृतिक भाषा में सवालों के जवाब देता है</li>
            <li>लेख, कोड, और रचनात्मक सामग्री लिख सकता है</li>
            <li>समस्याओं को हल करने में मदद करता है</li>
            <li>कई भाषाओं में बातचीत कर सकता है</li>
            <li>जानकारी को सरल तरीके से समझाता है</li>
          </ul>
        </>
      )
    },
    working: {
      title: 'यह कैसे काम करता है?',
      content: (
        <>
          <p>ChatGPT GPT (Generative Pre-trained Transformer) तकनीक पर आधारित है:</p>
          <div style={{ background: '#f0f8ff', padding: '15px', borderRadius: '8px', margin: '15px 0' }}>
            <h4>1. प्रशिक्षण (Training)</h4>
            <p>इंटरनेट पर उपलब्ध करोड़ों पेजों से डेटा सीखता है</p>
          </div>
          <div style={{ background: '#fff0f5', padding: '15px', borderRadius: '8px', margin: '15px 0' }}>
            <h4>2. समझना (Understanding)</h4>
            <p>आपके सवाल का संदर्भ और मतलब समझता है</p>
          </div>
          <div style={{ background: '#f0fff0', padding: '15px', borderRadius: '8px', margin: '15px 0' }}>
            <h4>3. जवाब देना (Response)</h4>
            <p>सीखे हुए ज्ञान से सबसे उचित जवाब तैयार करता है</p>
          </div>
        </>
      )
    },
    uses: {
      title: 'ChatGPT का उपयोग',
      content: (
        <>
          <h3>आप ChatGPT का उपयोग कर सकते हैं:</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginTop: '20px' }}>
            <div style={{ background: '#e6f3ff', padding: '20px', borderRadius: '10px' }}>
              <h4>📚 शिक्षा</h4>
              <p>होमवर्क में मदद, अवधारणाएं समझना, अध्ययन सामग्री</p>
            </div>
            <div style={{ background: '#ffe6f0', padding: '20px', borderRadius: '10px' }}>
              <h4>💼 काम</h4>
              <p>ईमेल लिखना, रिपोर्ट बनाना, विचार मंथन</p>
            </div>
            <div style={{ background: '#e6ffe6', padding: '20px', borderRadius: '10px' }}>
              <h4>💻 कोडिंग</h4>
              <p>प्रोग्रामिंग सीखना, कोड डिबग करना, एल्गोरिथम समझना</p>
            </div>
            <div style={{ background: '#fff9e6', padding: '20px', borderRadius: '10px' }}>
              <h4>✍️ लेखन</h4>
              <p>कहानियां, कविताएं, ब्लॉग पोस्ट लिखना</p>
            </div>
            <div style={{ background: '#f0e6ff', padding: '20px', borderRadius: '10px' }}>
              <h4>🔍 अनुसंधान</h4>
              <p>जानकारी खोजना, विषयों को समझना</p>
            </div>
            <div style={{ background: '#ffe6e6', padding: '20px', borderRadius: '10px' }}>
              <h4>🌐 अनुवाद</h4>
              <p>भाषाओं के बीच अनुवाद करना</p>
            </div>
          </div>
        </>
      )
    },
    limitations: {
      title: 'सीमाएं और सावधानियां',
      content: (
        <>
          <h3>ध्यान रखने योग्य बातें:</h3>
          <div style={{ background: '#fff3cd', padding: '20px', borderRadius: '10px', marginTop: '15px' }}>
            <h4>⚠️ सीमाएं</h4>
            <ul>
              <li>कभी-कभी गलत या पुरानी जानकारी दे सकता है</li>
              <li>वास्तविक समय की जानकारी नहीं है</li>
              <li>व्यक्तिगत राय या भावनाएं नहीं रखता</li>
              <li>100% सटीकता की गारंटी नहीं</li>
            </ul>
          </div>
          <div style={{ background: '#d4edda', padding: '20px', borderRadius: '10px', marginTop: '15px' }}>
            <h4>✅ सुझाव</h4>
            <ul>
              <li>महत्वपूर्ण जानकारी को सत्यापित करें</li>
              <li>इसे सहायक उपकरण के रूप में उपयोग करें</li>
              <li>गोपनीय जानकारी साझा न करें</li>
              <li>आलोचनात्मक सोच बनाए रखें</li>
            </ul>
          </div>
        </>
      )
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <header style={{
          textAlign: 'center',
          color: 'white',
          padding: '40px 20px',
          marginBottom: '30px'
        }}>
          <h1 style={{ fontSize: '3em', margin: '0 0 10px 0', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
            💬 ChatGPT
          </h1>
          <p style={{ fontSize: '1.3em', margin: 0, opacity: 0.9 }}>
            ChatGPT क्या है? - पूरी जानकारी हिंदी में
          </p>
        </header>

        <div style={{
          background: 'white',
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            background: '#f8f9fa',
            borderBottom: '2px solid #e0e0e0'
          }}>
            {Object.keys(sections).map(key => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                style={{
                  flex: '1 1 200px',
                  padding: '20px',
                  border: 'none',
                  background: activeTab === key ? 'white' : 'transparent',
                  color: activeTab === key ? '#667eea' : '#666',
                  fontWeight: activeTab === key ? 'bold' : 'normal',
                  fontSize: '16px',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  borderBottom: activeTab === key ? '3px solid #667eea' : '3px solid transparent'
                }}
              >
                {sections[key].title}
              </button>
            ))}
          </div>

          <div style={{ padding: '40px' }}>
            <h2 style={{ color: '#333', marginTop: 0 }}>{sections[activeTab].title}</h2>
            <div style={{ color: '#555', lineHeight: '1.8', fontSize: '16px' }}>
              {sections[activeTab].content}
            </div>
          </div>
        </div>

        <footer style={{
          textAlign: 'center',
          color: 'white',
          padding: '30px 20px',
          marginTop: '30px',
          opacity: 0.9
        }}>
          <p>यह एक शैक्षिक वेबसाइट है जो ChatGPT के बारे में जानकारी प्रदान करती है</p>
        </footer>
      </div>
    </div>
  );
}
