import { expect } from 'vitest'

import { test } from '../__helpers/int/vitest.js'
import { postsSlug } from './collections/Posts/index.js'

test.suite('slug unique per tenant', { config: './config.ts' }, () => {
  test.beforeEach(async ({ payload }) => {
    await payload.create({
      collection: postsSlug,
      data: { tenant: 'a', title: 'Local SEO' },
      overrideAccess: true,
    })
  })

  test('generates the same slug for another tenant', async ({ payload }) => {
    const post = await payload.create({
      collection: postsSlug,
      data: { tenant: 'b', title: 'Local SEO' },
      overrideAccess: true,
    })

    expect(post.slug).toBe('local-seo')
  })

  test('accepts the same explicit slug for another tenant', async ({ payload }) => {
    const post = await payload.create({
      collection: postsSlug,
      data: { slug: 'local-seo', tenant: 'b', title: 'Other title' },
      overrideAccess: true,
    })

    expect(post.slug).toBe('local-seo')
  })
})
