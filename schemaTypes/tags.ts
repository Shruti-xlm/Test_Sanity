import {defineField} from 'sanity'

/** Single source of truth for role tag values (sections, products, chat). */
export const ROLES = [
  {title: 'Quality Assurance / Compliance', value: 'quality'},
  {title: 'Validation / CSV Engineer', value: 'validation_eng'},
  {title: 'IT / Digital Systems', value: 'it'},
  {title: 'Lab / QC Operations', value: 'lab_qc'},
  {title: 'Manufacturing / Engineering', value: 'manufacturing'},
  {title: 'Executive / Leadership', value: 'exec'},
] as const

export const INTERESTS = [
  {title: 'Validation', value: 'validation'},
  {title: 'Monitoring', value: 'monitoring'},
  {title: 'Compliance', value: 'compliance'},
  {title: 'Cost', value: 'cost'},
] as const

export const INDUSTRIES = [
  {title: 'Pharma', value: 'pharma'},
  {title: 'Biotech', value: 'biotech'},
  {title: 'Med device', value: 'meddevice'},
  {title: 'CDMO / CRO', value: 'cdmo'},
] as const

export const tagFields = [
  defineField({
    name: 'roles',
    title: 'Roles',
    type: 'array',
    of: [{type: 'string'}],
    options: {
      list: [...ROLES],
      layout: 'grid',
    },
  }),
  defineField({
    name: 'interests',
    title: 'Interests',
    type: 'array',
    of: [{type: 'string'}],
    options: {
      list: [...INTERESTS],
      layout: 'grid',
    },
  }),
  defineField({
    name: 'industries',
    title: 'Industries',
    type: 'array',
    of: [{type: 'string'}],
    options: {
      list: [...INDUSTRIES],
      layout: 'grid',
    },
  }),
  defineField({
    name: 'isDefault',
    title: 'Default variant',
    type: 'boolean',
    initialValue: false,
  }),
  defineField({
    name: 'priority',
    title: 'Priority',
    type: 'number',
    initialValue: 0,
  }),
]