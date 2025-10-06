// src/components/AddAccountModal.js
import React, { useState } from 'react';
import { auth } from '../firebase';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../firebase';

function AddAccountModal({ platform, onClose, onSuccess }) {
  const [accountData, setAccountData] = useState({
    username: '',
    accessToken: '',
    additionalInfo: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAccountData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Provera osnovnih podataka
      if (!accountData.username || !accountData.accessToken) {
        throw new Error('Korisničko ime i Access Token su obavezni');
      }

      // Kreiranje dokumenta za bazu
      const newAccount = {
        userId: auth.currentUser.uid,
        platform: platform.toLowerCase(),
        username: accountData.username,
        accessToken: accountData.accessToken,
        additionalInfo: accountData.additionalInfo || null,
        createdAt: new Date(),
        isActive: true,
        lastUsed: new Date()
      };

      // Dodavanje u Firestore kolekciju 'accounts'
      const docRef = await addDoc(collection(db, 'accounts'), newAccount);
      
      console.log(`Nalog uspešno dodat sa ID: ${docRef.id}`);
      onSuccess(newAccount); // Prosleđivanje dodatog naloga
      onClose();
    } catch (err) {
      console.error('Greška pri dodavanju naloga:', err);
      setError(err.message || 'Došlo je do greške pri dodavanju naloga');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Dodaj {platform} nalog</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Korisničko ime:</label>
            <input
              type="text"
              name="username"
              value={accountData.username}
              onChange={handleInputChange}
              required
              placeholder={`Unesite ${platform} korisničko ime`}
            />
          </div>

          <div className="form-group">
            <label>Access Token:</label>
            <input
              type="text"
              name="accessToken"
              value={accountData.accessToken}
              onChange={handleInputChange}
              required
              placeholder="Unesite access token"
            />
          </div>

          <div className="form-group">
            <label>Dodatne informacije (opciono):</label>
            <textarea
              name="additionalInfo"
              value={accountData.additionalInfo}
              onChange={handleInputChange}
              placeholder="Dodatne napomene o nalogu"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="modal-actions">
            <button 
              type="button" 
              onClick={onClose} 
              className="cancel-btn"
              disabled={isLoading}
            >
              Otkaži
            </button>
            <button 
              type="submit" 
              className="submit-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Čuvanje...' : 'Sačuvaj nalog'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddAccountModal;