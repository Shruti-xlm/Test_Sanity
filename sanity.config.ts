import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

const SECTION_KINDS = [
  'hero',
  'products',
  'howItWorks',
  'roi',
  'stats',
  'testimonials',
  'insights',
  'faq',
  'cta',
  'contact',
] as const

export default defineConfig({
  name: 'default',
  title: 'xLM Continuous Intelligence',

  projectId: '02aexi9i',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Site settings')
              .id('siteSettings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.divider(),
            S.listItem()
              .title('Sections')
              .child(
                S.list()
                  .title('Sections by kind')
                  .items(
                    SECTION_KINDS.map((kind) =>
                      S.listItem()
                        .title(kind)
                        .child(
                          S.documentList()
                            .title(kind)
                            .filter(`_type == "section" && kind == "${kind}"`),
                        ),
                    ),
                  ),
              ),
            S.documentTypeListItem('product').title('Products'),
            S.documentTypeListItem('question').title('Questions'),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
})