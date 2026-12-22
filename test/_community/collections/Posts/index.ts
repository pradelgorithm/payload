import type { CollectionConfig } from 'payload'

export const postsSlug = 'posts'

export const PostsCollection: CollectionConfig = {
  slug: postsSlug,
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
    },
    {
      name: 'tenant',
      type: 'text',
    },
    {
      name: 'slug',
      type: 'slug',
      unique: false,
      useAsSlug: 'title',
    },
  ],
  indexes: [{ fields: ['tenant', 'slug'], unique: true }],
  versions: false,
}
