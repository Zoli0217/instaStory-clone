import React, { useState, type ChangeEvent } from 'react'

function ImageToBase64(file:File): Promise<string>{
    return new Promise((resolve, reject) => {
        const reader = new FileReader()

        reader.onload = () => {
            if(typeof reader.result === 'string') {
                resolve(reader.result)
            }else{
                reject(new Error('Failed to convert image to base64'))
            }
        }
        reader.onerror = () => {
            reject(reader.error ?? new Error('Failed to read file'))
        }
        reader.readAsDataURL(file)
    })
}

type ImageInputProps = {
    uploadedImage: (base64string:string) => void

}

const ImageInput = ({ uploadedImage }: ImageInputProps) => {
  const [loading, setLoading] = useState<boolean>(false)

  const handleUpload = async (e:ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if(!file) return
    setLoading(true)
    const base64string = await ImageToBase64(file)
    console.log(base64string)
    uploadedImage(base64string)
    setLoading(false)

    console.log(file)
  }

  return (
    <div>
        <input type="file" accept="image/*" disabled={loading} onChange={handleUpload} />

        { loading && <span>⏳</span> }
    </div>
  )
}

export default ImageInput