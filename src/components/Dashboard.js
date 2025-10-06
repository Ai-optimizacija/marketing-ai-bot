// src/components/Dashboard.js
import React, { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import AddAccountModal from './AddAccountModal';
import '../styles/Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const [accounts, setAccounts] = useState({
    facebook: [],
    instagram: [],
    tiktok: []
  });
  const [automation, setAutomation] = useState({
    files: null,
    language: 'en',
    frequency: 1,
    networks: [],
    description: '',
    email: ''
  });
  const [showModal, setShowModal] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState('');

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Greška pri odjavi:', error);
    }
  };

  const handleAutomationSubmit = (e) => {
    e.preventDefault();
    console.log('Pokrenuta automatizacija:', automation);
    // Firebase logika za čuvanje automatizacije
  };

  const openAccountModal = (platform) => {
    setSelectedPlatform(platform);
    setShowModal(true);
  };

  const handleAddAccount = (newAccount) => {
    setAccounts(prev => ({
      ...prev,
      [newAccount.platform]: [...prev[newAccount.platform], newAccount]
    }));
    setShowModal(false);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>AI Posts</h1>
        <button onClick={handleLogout} className="logout-btn">
          Odjavi se
        </button>
      </header>

      <section className="accounts-section">
        <h3>Povezani nalozi</h3>
        <div className="platforms-grid">
          {['Facebook', 'Instagram', 'TikTok'].map((platform) => {
            const platformKey = platform.toLowerCase();
            return (
              <div key={platformKey} className="platform-card">
                <h4>{platform} ({accounts[platformKey].length}/5)</h4>
                <button 
                  onClick={() => openAccountModal(platformKey)}
                  className="connect-btn"
                  disabled={accounts[platformKey].length >= 5}
                >
                  Dodaj nalog
                </button>
                <div className="accounts-list">
                  {accounts[platformKey].map((account, index) => (
                    <div key={index} className="account-item">
                      {account.username}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <form onSubmit={handleAutomationSubmit} className="automation-form">
        <h2>Marketing AI automatizacija</h2>
        
        <div className="form-group">
          <label>1. Izaberi fajlove:</label>
          <input 
            type="file" 
            multiple 
            onChange={(e) => setAutomation({...automation, files: e.target.files})}
          />
        </div>

        <div className="form-group">
          <label>2. Izaberi jezik opisa:</label>
          <select
            value={automation.language}
            onChange={(e) => setAutomation({...automation, language: e.target.value})}
          >
            <option value="en">Engleski</option>
            <option value="sr">Srpski</option>
            <option value="de">Nemacki</option>
            <option value="fr">Francuski</option>
            <option value="ch">Kineski</option>
          </select>
        </div>

        <div className="form-group">
          <label>3. Učestanost oglasa dnevno:</label>
          <input
            type="number"
            min="1"
            value={automation.frequency}
            onChange={(e) => setAutomation({...automation, frequency: e.target.value})}
          />
        </div>

        <div className="form-group">
          <label>4. Izaberi društvene mreže:</label>
          <div className="platforms-checkbox">
            {['Instagram', 'Facebook', 'TikTok'].map((platform) => (
              <label key={platform}>
                <input
                  type="checkbox"
                  checked={automation.networks.includes(platform)}
                  onChange={(e) => {
                    const networks = e.target.checked
                      ? [...automation.networks, platform]
                      : automation.networks.filter(p => p !== platform);
                    setAutomation({...automation, networks});
                  }}
                />
                {platform}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>5. Dodaj opis (opciono):</label>
          <textarea
            value={automation.description}
            onChange={(e) => setAutomation({...automation, description: e.target.value})}
          />
        </div>

        <button type="submit" className="submit-btn">
          Pokreni automatizaciju
        </button>
      </form>

      {showModal && (
        <AddAccountModal
          platform={selectedPlatform}
          onClose={() => setShowModal(false)}
          onSuccess={handleAddAccount}
        />
      )}
    </div>
  );
}

export default Dashboard;