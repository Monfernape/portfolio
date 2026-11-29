import { promises as fs } from 'fs';
import { notFound } from 'next/navigation';
import profileData from '../../public/content/profileData.json';
import CaseStudy from './CaseStudy';

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const slug = (await params).slug;
  if (!/^[a-z0-9][a-z0-9_-]*$/i.test(slug)) notFound();
  let file: string;
  try {
    file = await fs.readFile(process.cwd() + `/public/content/${slug}.md`, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') notFound();
    throw error;
  }

  return (
    <div>
      <CaseStudy cv={profileData} markdownText={file} />
    </div>
  );
}
