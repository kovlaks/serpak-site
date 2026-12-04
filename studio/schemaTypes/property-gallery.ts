import {defineArrayMember, defineField, defineType} from 'sanity'
import {parsePropertyIdentifier} from '../../lib/property-identifier'
import {apiVersion} from '../project'
import {GalleryInput} from './gallery-input'

const galleryImage = defineArrayMember({
  type: 'image',
  fields: [defineField({name: 'alt', title: 'Tekst alternatywny', type: 'string'})],
})

export const propertyGallery = defineType({
  name: 'propertyGallery',
  title: 'Nieruchomości',
  type: 'document',
  fields: [
    defineField({
      name: 'propertyIdentifier',
      title: 'Numer nieruchomości',
      type: 'string',
      validation: (rule) => rule.required().custom(async (identifier, context) => {
        if (!identifier) return true
        if (identifier !== parsePropertyIdentifier(identifier)) {
          return 'Wpisz numer nieruchomości w formacie 01U-1126.'
        }

        const id = (context.document?._id ?? '').replace(/^drafts\./, '')
        const duplicate = await context.getClient({apiVersion}).withConfig({useCdn: false}).fetch<boolean>(
          'defined(*[_type == "propertyGallery" && propertyIdentifier in $identifiers && !(_id in $currentIds)][0]._id)',
          {identifiers: [identifier, identifier.replace('-', '/')], currentIds: [id, `drafts.${id}`]},
          {perspective: 'raw'},
        )
        return duplicate ? 'Ten numer nieruchomości jest już używany.' : true
      }),
    }),
    defineField({
      name: 'publicPhotos',
      title: 'Zdjęcia publiczne',
      type: 'array',
      of: [galleryImage],
      components: {input: GalleryInput},
    }),
    defineField({
      name: 'ownerPhotos',
      title: 'Zdjęcia dla właściciela',
      description: 'Zdjęcia w tej galerii są przeznaczone do strefy właściciela, ale są przechowywane w publicznym zbiorze danych. Nie dodawaj dokumentów, danych osobowych ani materiałów poufnych.',
      type: 'array',
      of: [galleryImage],
      components: {input: GalleryInput},
    }),
  ],
  preview: {select: {title: 'propertyIdentifier'}},
})
