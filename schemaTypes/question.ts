import {defineArrayMember, defineField, defineType} from 'sanity'

export const question = defineType({
  name: 'question',
  title: 'Chat question',
  type: 'document',
  fields: [
    defineField({name: 'order', type: 'number', validation: (r) => r.required()}),
    defineField({
      name: 'key',
      type: 'string',
      options: {
        list: [
          {title: 'Name', value: 'name'},
          {title: 'Company', value: 'company'},
          {title: 'Email', value: 'email'},
          {title: 'Company about', value: 'companyAbout'},
          {title: 'Recent focus', value: 'recentFocus'},
          {title: 'Role', value: 'role'},
          {title: 'Interests', value: 'interests'},
          {title: 'Industry', value: 'industry'},
          {title: 'Looking for', value: 'lookingFor'},
        ],
      },
    }),
    defineField({name: 'text', type: 'string'}),
    defineField({
      name: 'type',
      type: 'string',
      options: {
        list: [
          {title: 'Single', value: 'single'},
          {title: 'Multi', value: 'multi'},
          {title: 'Text', value: 'text'},
        ],
      },
    }),
    defineField({name: 'required', type: 'boolean', initialValue: true}),
    defineField({
      name: 'options',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({name: 'label', type: 'string'}),
            defineField({name: 'value', type: 'string'}),
          ],
        }),
      ],
    }),
  ],
  orderings: [{title: 'Order', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]}],
})