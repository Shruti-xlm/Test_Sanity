import {defineField, defineType} from 'sanity'
import {tagFields} from './tags'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({name: 'name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'code', type: 'string'}),
    defineField({name: 'icon', title: 'Icon (emoji)', type: 'string'}),
    defineField({name: 'shortValue', type: 'string'}),
    defineField({
      name: 'bullets',
      type: 'array',
      of: [{type: 'string'}],
    }),
    ...tagFields,
  ],
  preview: {
    select: {title: 'name', subtitle: 'code'},
  },
})