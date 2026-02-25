import { useState, useEffect } from 'react';
import './ImageReader.css';

interface ImageReaderProps {
  imageUrl: string;
  title?: string;
}

const ImageReader: React.FC<ImageReaderProps> = ({ imageUrl, title }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);
  const [useProxy, setUseProxy] = useState(false);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        setLoading(true);
        setError(null);
        
        let targetUrl = imageUrl;
        
        // Si l'utilisateur veut utiliser un proxy pour contourner CORS
        if (useProxy) {
          targetUrl = `https://cors-anywhere.herokuapp.com/${imageUrl}`;
        }
        
        const response = await fetch(targetUrl, {
          method: 'GET',
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
          }
        });
        
        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status} - ${response.statusText}`);
        }
        
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        setImageData(objectUrl);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erreur lors du chargement de l\'image';
        
        // Détecter les erreurs CORS spécifiques
        if (errorMessage.includes('CORS') || errorMessage.includes('403') || errorMessage.includes('Access-Control-Allow-Origin')) {
          setError(`Erreur CORS: Le site bloque l'accès. ${!useProxy ? 'Essayez d\'activer le proxy.' : 'Le proxy ne fonctionne pas non plus.'}`);
        } else {
          setError(errorMessage);
        }
      } finally {
        setLoading(false);
      }
    };

    if (imageUrl) {
      fetchImage();
    }

    return () => {
      if (imageData) {
        URL.revokeObjectURL(imageData);
      }
    };
  }, [imageUrl, useProxy]);

  const handleRetryWithProxy = () => {
    setUseProxy(true);
  };

  if (loading) {
    return (
      <div className="image-reader loading">
        <div className="spinner"></div>
        <p>Chargement de l'image...</p>
        {useProxy && <p className="proxy-notice">🔄 Utilisation du proxy CORS</p>}
      </div>
    );
  }

  if (error) {
    return (
      <div className="image-reader error">
        <p>❌ Erreur: {error}</p>
        <div className="error-actions">
          <button onClick={() => window.location.reload()}>Réessayer</button>
          {!useProxy && (
            <button onClick={handleRetryWithProxy} className="proxy-button">
              🔄 Essayer avec proxy CORS
            </button>
          )}
        </div>
        <div className="error-help">
          <h4>💡 Conseils pour les sites protégés :</h4>
          <ul>
            <li>Certains sites bloquent l'accès direct aux images</li>
            <li>Essayez des URLs d'images publiques (Unsplash, Picsum, etc.)</li>
            <li>Les sites de manga ont souvent des protections anti-bot</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="image-reader">
      {title && <h3 className="image-title">{title}</h3>}
      <div className="image-container">
        <img 
          src={imageData || imageUrl} 
          alt={title || 'Image'} 
          className="displayed-image"
          onLoad={() => setLoading(false)}
        />
      </div>
      {useProxy && (
        <div className="proxy-info">
          <p>✅ Image chargée via proxy CORS</p>
        </div>
      )}
    </div>
  );
};

export default ImageReader; 