import Link from 'next/link';
import GitHubLink from '@/components/GitHubLink';

export default function Home() {
  return (
    <main>
      <h1>NextJS Homework</h1>
      <ul>
        <li><Link href="/count">Counters</Link></li>
        <li><Link href="/githublink">GitHub Link</Link></li>
        <li><Link href="/store">Store</Link></li>
      </ul>
      <GitHubLink />
    </main>
  );
}
