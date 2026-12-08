import React, { useEffect, useState } from 'react'
import ImageInput from './components/ImageInput'
import StoryThumbnail from './components/StoryThumbnail'

export const removeTime = 5

export type StoryImage = {
  imageBase64: string,
  date: string,
  timeLeft: number
}

const App = () => {
  const [images, setImages] = useState<StoryImage[]>([])

  const uploadNewImage = (image: string) => {
    const newImage:StoryImage = {
      imageBase64: image,
      timeLeft: removeTime,
      date: new Date().toISOString()
    }

    setImages(prev => [...prev, newImage])
  }

  useEffect(() => {
      const intervalId = setInterval(() =>{
        const currentDateTime = new Date()

        images.forEach((image) => {
          const timeSpent = currentDateTime.getTime() - (new Date(image.date)).getTime()
          if(timeSpent > removeTime * 1000){
            setImages(prev => prev.filter(prevImg => prevImg !== image))
          }else{
            setImages(prev => prev.map((curr) => {
              if(curr == image){
                return {...image, timeLeft: removeTime - Math.floor(timeSpent / 1000)}
              }
              return curr
            }))
          }
        })
      },500)
      
      return () => clearInterval(intervalId)
    },[images])

  return (
    <div>
      <h1>Alsópolcos Insta</h1>
      <ImageInput uploadedImage={uploadNewImage}/>

      <div className="imageWrapper">
        {images.map(image => <StoryThumbnail storyImage={image}/>)}
      </div>

    </div>
  )
}

export default App