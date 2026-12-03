import {Button, Stack, Text} from '@sanity/ui'
import {type ChangeEvent, useRef, useState} from 'react'
import {type ArrayOfObjectsInputProps, insert, setIfMissing, useClient} from 'sanity'
import {apiVersion} from '../project'

type GalleryImage = {
  _type: 'image'
  _key: string
  asset: {_type: 'reference'; _ref: string}
}

export function GalleryInput(props: ArrayOfObjectsInputProps) {
  const client = useClient({apiVersion})
  const fileInput = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [failed, setFailed] = useState<string[]>([])

  async function uploadFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.currentTarget.files ?? [])
    event.currentTarget.value = ''
    if (files.length === 0 || uploading || props.readOnly) return

    setUploading(true)
    setFailed([])
    const images: GalleryImage[] = []
    const failedFiles: string[] = []
    try {
      for (const file of files) {
        try {
          const asset = await client.assets.upload('image', file, {filename: file.name})
          images.push({
            _type: 'image',
            _key: crypto.randomUUID(),
            asset: {_type: 'reference', _ref: asset._id},
          })
        } catch {
          failedFiles.push(file.name)
        }
      }

      if (images.length > 0) {
        props.onChange([setIfMissing([]), insert(images, 'after', [-1])])
      }
    } finally {
      setFailed(failedFiles)
      setUploading(false)
    }
  }

  return (
    <Stack gap={2}>
      {!props.readOnly && (
        <>
          <input ref={fileInput} type="file" accept="image/*" multiple hidden onChange={uploadFiles} />
          <Button type="button" mode="ghost" disabled={uploading} text="Prześlij zdjęcia" onClick={() => fileInput.current?.click()} />
          {uploading && <Text role="status" size={1}>Przesyłanie zdjęć…</Text>}
          {failed.length > 0 && <Text role="status" size={1}>Nie udało się przesłać zdjęć ({failed.join(', ')})</Text>}
        </>
      )}
      {props.renderDefault(props)}
    </Stack>
  )
}
