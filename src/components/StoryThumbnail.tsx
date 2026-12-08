import React from 'react'
import { removeTime, type StoryImage } from '../App'

type StoryThumbnailProps = {
    storyImage: StoryImage
}

const StoryThumbnail = ({ storyImage }: StoryThumbnailProps) => {
  return (
    <div className='storyThumbnail' style = {{
        background: `conic-gradient(
            orange 0deg ${ storyImage.timeLeft / removeTime * 360 }deg, 
            transparent 0deg 360deg
        )`
    }}>
        <img src={storyImage.imageBase64}/>
    </div>
  )
}

export default StoryThumbnail