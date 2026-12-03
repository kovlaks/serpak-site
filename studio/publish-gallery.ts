import type {DocumentActionComponent} from 'sanity'

function comparableGallery(value: unknown) {
  return JSON.stringify(value ?? [], (_key, item: unknown) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return item
    return Object.fromEntries(Object.entries(item).sort(([first], [second]) => first.localeCompare(second)))
  })
}

export function guardGalleryPublish(usePublishAction: DocumentActionComponent): DocumentActionComponent {
  const useGalleryPublish: DocumentActionComponent = (props) => {
    const action = usePublishAction(props)
    const {draft, published} = props
    if (!action || !draft || !published) return action

    const publicChanged = comparableGallery(draft.publicPhotos) !== comparableGallery(published.publicPhotos)
    const ownerChanged = comparableGallery(draft.ownerPhotos) !== comparableGallery(published.ownerPhotos)
    if (!publicChanged || !ownerChanged) return action

    return {
      ...action,
      disabled: true,
      shortcut: null,
      onHandle: undefined,
      label: 'Opublikuj jedną galerię',
      title: 'Obie galerie mają zmiany. Przywróć opublikowaną wersję jednej galerii, aby opublikować drugą.',
    }
  }

  useGalleryPublish.action = usePublishAction.action
  return useGalleryPublish
}
