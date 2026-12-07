import React, { useState } from 'react'
import ImageInput from './components/ImageInput'

type StoryImage = {
  imageBase64: string,
  date: string
}

const App = () => {
  const [images, setImages] = useState<StoryImage[]>([])

  const uploadNewImage = (image: string) => {
    const newImage:StoryImage = {
      imageBase64: image,
      date: new Date().toISOString()
    }

    setImages(prev => [...prev, newImage])
  }

  return (
    <div>
      <h1>Alsópolcos Insta</h1>
      <ImageInput uploadedImage={uploadNewImage}/>

      <div className="imageWrapper">
        {images.map(image => <img src={image.imageBase64}/>)}
      </div>

    </div>
  )
}

export default App