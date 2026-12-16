import {defineArrayMember, defineField, defineType} from 'sanity'
import {INDUSTRIES, INTERESTS, ROLES, tagFields} from './tags'

const KINDS = [
  {title: 'Hero', value: 'hero'},
  {title: 'Products', value: 'products'},
  {title: 'How it works', value: 'howItWorks'},
  {title: 'ROI', value: 'roi'},
  {title: 'Stats', value: 'stats'},
  {title: 'Testimonials', value: 'testimonials'},
  {title: 'Insights', value: 'insights'},
  {title: 'FAQ', value: 'faq'},
  {title: 'CTA', value: 'cta'},
  {title: 'Contact', value: 'contact'},
] as const

export const section = defineType({
  name: 'section',
  title: 'Section',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Internal title', type: 'string'}),
    defineField({
      name: 'kind',
      type: 'string',
      options: {list: [...KINDS]},
      validation: (r) => r.required(),
    }),
    ...tagFields,
    defineField({name: 'heading', type: 'string'}),
    defineField({name: 'subheading', type: 'text'}),
    defineField({
      name: 'ctaPrimary',
      type: 'object',
      fields: [
        defineField({name: 'label', type: 'string'}),
        defineField({name: 'href', type: 'string'}),
      ],
    }),
    defineField({
      name: 'ctaSecondary',
      type: 'object',
      fields: [
        defineField({name: 'label', type: 'string'}),
        defineField({name: 'href', type: 'string'}),
      ],
    }),
    defineField({name: 'image', type: 'image', options: {hotspot: true}}),
    defineField({
      name: 'steps',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'number', type: 'string'}),
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'description', type: 'text'}),
            defineField({name: 'badge', type: 'string'}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'roiTabs',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'tabLabel', type: 'string'}),
            defineField({name: 'headlineStat', type: 'string'}),
            defineField({
              name: 'before',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({name: 'label', type: 'string'}),
                    defineField({name: 'detail', type: 'string'}),
                  ],
                }),
              ],
            }),
            defineField({
              name: 'after',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  fields: [
                    defineField({name: 'label', type: 'string'}),
                    defineField({name: 'detail', type: 'string'}),
                  ],
                }),
              ],
            }),
            defineField({
              name: 'roles',
              type: 'array',
              of: [{type: 'string'}],
              options: {list: [...ROLES], layout: 'grid'},
            }),
            defineField({
              name: 'interests',
              type: 'array',
              of: [{type: 'string'}],
              options: {list: [...INTERESTS], layout: 'grid'},
            }),
            defineField({
              name: 'industries',
              type: 'array',
              of: [{type: 'string'}],
              options: {list: [...INDUSTRIES], layout: 'grid'},
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'stats',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'value', type: 'string'}),
            defineField({name: 'label', type: 'string'}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'testimonials',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'quote', type: 'text'}),
            defineField({name: 'name', type: 'string'}),
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'company', type: 'string'}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'logos',
      title: 'Customer logos (names)',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'articles',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'category', type: 'string'}),
            defineField({name: 'title', type: 'string'}),
            defineField({name: 'excerpt', type: 'text'}),
            defineField({name: 'href', type: 'string'}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'faqs',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'question', type: 'string'}),
            defineField({name: 'answer', type: 'text'}),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'kind'},
  },
})