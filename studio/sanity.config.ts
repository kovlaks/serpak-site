import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {project} from './project'
import {guardGalleryPublish} from './publish-gallery'
import {propertyGallery} from './schemaTypes/property-gallery'

export default defineConfig({
  ...project,
  name: 'serpakowski',
  title: 'SERPAKOWSKI Nieruchomości',
  plugins: [structureTool()],
  schema: {types: [propertyGallery]},
  document: {
    actions: (actions, context) => context.schemaType === propertyGallery.name
      ? actions.map((action) => action.action === 'publish' ? guardGalleryPublish(action) : action)
      : actions,
  },
})
