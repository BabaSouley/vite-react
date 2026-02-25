import { useState } from 'react';
import './ImageUrlInput.css';

interface ImageUrlInputProps {
  onImageUrlChange: (url: string) => void;
  currentUrl: string;
}

const ImageUrlInput: React.FC<ImageUrlInputProps> = ({ onImageUrlChange, currentUrl }) => {
  const [inputUrl, setInputUrl] = useState(currentUrl);
  const [isValid, setIsValid] = useState(true);

  const validateUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUrl = inputUrl.trim();
    
    if (trimmedUrl && validateUrl(trimmedUrl)) {
      setIsValid(true);
      onImageUrlChange(trimmedUrl);
    } else {
      setIsValid(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputUrl(value);
    if (value.trim()) {
      setIsValid(validateUrl(value));
    } else {
      setIsValid(true);
    }
  };

  const handleExampleClick = (exampleUrl: string) => {
    setInputUrl(exampleUrl);
    setIsValid(true);
    onImageUrlChange(exampleUrl);
  };

  return (
    <div className="image-url-input">
      <form onSubmit={handleSubmit} className="url-form">
        <div className="input-group">
          <input
            type="url"
            value={inputUrl}
            onChange={handleInputChange}
            placeholder="Entrez l'URL de l'image..."
            className={`url-input ${!isValid ? 'invalid' : ''}`}
            required
          />
          <button type="submit" className="load-button">
            📖 Charger
          </button>
        </div>
        {!isValid && inputUrl.trim() && (
          <p className="error-message">❌ URL invalide</p>
        )}
      </form>

      <div className="examples">
        <h4>✅ Exemples d'images qui fonctionnent :</h4>
        <div className="example-buttons">
          <button 
            onClick={() => handleExampleClick('https://picsum.photos/800/600')}
            className="example-button"
          >
            🖼️ Image aléatoire
          </button>
          <button 
            onClick={() => handleExampleClick('https://via.placeholder.com/800x600/667eea/ffffff?text=Image+Test')}
            className="example-button"
          >
            🎨 Placeholder
          </button>
          <button 
            onClick={() => handleExampleClick('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800')}
            className="example-button"
          >
            🌄 Photo nature
          </button>
        </div>
        
        <div className="warning-section">
          <h4>⚠️ Sites protégés (ne fonctionnent pas) :</h4>
          <div className="warning-buttons">
            <button 
              onClick={() => handleExampleClick('https://fmteam.fr/read/kingdom/fr/ch/845#1')}
              className="warning-button"
              disabled
            >
              🚫 FMTeam.fr (protégé)
            </button>
            <button 
              onClick={() => handleExampleClick('https://mangadex.org/')}
              className="warning-button"
              disabled
            >
              🚫 MangaDex (protégé)
            </button>
          </div>
          <p className="warning-text">
            Les sites de manga ont des protections anti-bot qui bloquent l'accès direct aux images.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageUrlInput; 