import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://mathplus.com.vn';

  let posts: { slug: string; updatedAt: Date }[] = [];
  let courses: { slug: string; updatedAt: Date }[] = [];
  let successStories: { slug: string; updatedAt: Date }[] = [];
  let documents: { slug: string; updatedAt: Date }[] = [];

  try {
    [posts, courses, successStories, documents] = await Promise.all([
      prisma.post.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.course.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.successStory.findMany({ select: { slug: true, updatedAt: true } }),
      prisma.document.findMany({ select: { slug: true, updatedAt: true } }),
    ]);
  } catch (error) {
    console.error('Failed to fetch data for sitemap:', error);
  }

  const postUrls: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const courseUrls: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${baseUrl}/khoa-hoc/${course.slug}`,
    lastModified: course.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const storyUrls: MetadataRoute.Sitemap = successStories.map((story) => ({
    url: `${baseUrl}/cau-chuyen-thanh-cong/${story.slug}`,
    lastModified: story.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const documentUrls: MetadataRoute.Sitemap = documents.map((doc) => ({
    url: `${baseUrl}/tai-lieu/${doc.slug}`,
    lastModified: doc.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/gioi-thieu`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/khoa-hoc`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/doi-ngu-giao-vien`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cau-chuyen-thanh-cong`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/dang-ki-hoc`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tai-lieu`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/trac-nghiem`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/lien-he`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...courseUrls,
    ...documentUrls,
    ...postUrls,
    ...storyUrls,
  ];
}
