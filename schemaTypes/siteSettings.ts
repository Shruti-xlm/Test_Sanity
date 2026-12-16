import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({name: 'siteName', title: 'Site name', type: 'string'}),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', type: 'string', title: 'Alt text'})],
    }),
    defineField({
      name: 'announcement',
      title: 'Announcement bar',
      type: 'object',
      fields: [
        defineField({name: 'text', type: 'string'}),
        defineField({name: 'href', type: 'string'}),
        defineField({name: 'show', type: 'boolean', initialValue: true}),
      ],
    }),
    defineField({
      name: 'navbar',
      title: 'Navbar',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'navItem',
          fields: [
            defineField({name: 'label', type: 'string'}),
            defineField({name: 'href', type: 'string'}),
            defineField({name: 'isButton', type: 'boolean', initialValue: false}),
          ],
          preview: {select: {title: 'label', subtitle: 'href'}},
        }),
      ],
    }),
    defineField({
      name: 'footer',
      title: 'Footer',
      type: 'object',
      fields: [
        defineField({name: 'tagline', type: 'text'}),
        defineField({
          name: 'columns',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'heading', type: 'string'}),
                defineField({
                  name: 'links',
                  type: 'array',
                  of: [
                    defineArrayMember({
                      type: 'object',
                      fields: [
                        defineField({name: 'label', type: 'string'}),
                        defineField({name: 'href', type: 'string'}),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        defineField({
          name: 'social',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'platform', type: 'string'}),
                defineField({name: 'url', type: 'string'}),
              ],
            }),
          ],
        }),
        defineField({name: 'copyright', type: 'string'}),
      ],
    }),
    defineField({
      name: 'offices',
      title: 'Offices',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'name', type: 'string'}),
            defineField({name: 'address', type: 'text'}),
            defineField({name: 'phone', type: 'string'}),
          ],
        }),
      ],
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        defineField({name: 'title', type: 'string'}),
        defineField({name: 'description', type: 'text'}),
      ],
    }),
  ],
})