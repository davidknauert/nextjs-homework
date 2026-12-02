// Paragraph component with a link to the GitHub repo and the final project idea.
// TODO: replace the URL and the final-project text with your own.
const REPO_URL = 'https://github.com/davidknauert/nextjs-homework';

export default function GitHubLink() {
  return (
    <p className="github-paragraph">
      The code for this project is on GitHub:{' '}
      <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
        {REPO_URL}
      </a>
      . For my final project, I&apos;m interested in building a practical web application
      using React state management and REST APIs. I&apos;d like it to include searchable data,
      a modern interface, and a feature for users to save or manage information.
    </p>
  );
}
