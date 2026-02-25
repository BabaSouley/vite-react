import { useState } from 'react'
import './App.css'
import ImageReader from './components/ImageReader'
import ImageUrlInput from './components/ImageUrlInput'

function App() {
  const [currentImageUrl, setCurrentImageUrl] = useState('https://picsum.photos/800/600')
  const [imageTitle, setImageTitle] = useState('Image aléatoire')

  const handleImageUrlChange = (url: string) => {
    setCurrentImageUrl(url)
    // Générer un titre basé sur l'URL
    const urlParts = url.split('/')
    const fileName = urlParts[urlParts.length - 1] || 'Image'
    setImageTitle(fileName.split('?')[0] || 'Image')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📖 Liseuse d'Images</h1>
        <p>Récupérez et visualisez des images depuis n'importe quelle URL</p>
      </header>

      <main className="app-main">
        <ImageUrlInput 
          onImageUrlChange={handleImageUrlChange}
          currentUrl={currentImageUrl}
        />
        
        <ImageReader 
          imageUrl={currentImageUrl}
          title={imageTitle}
        />
      </main>

      <footer className="app-footer">
        <p>✨ Liseuse d'Images - Récupération d'images depuis des sites externes</p>
      </footer>
    </div>
  )
}

export default App
