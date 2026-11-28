import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getCollection('docs');

  return rss({
    title: 'SwiftCash Help',
    description:
      'Guides and answers for the SwiftCash wallet: earn interest, secure your keys, and manage your SWIFT on the BNB Chain.',
    site: context.site ?? 'https://help.swiftcash.cc',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/guides/${post.id}/`,
    })),
  });
}
