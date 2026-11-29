
import { NextResponse } from 'next/server';

export const revalidate = 3600;

export async function GET() {
  try {
    const headers = {
      Accept: 'application/vnd.github+json',
    };

    const [profileResponse, reposResponse] = await Promise.all([
      fetch('https://api.github.com/users/Srinith074', {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        'https://api.github.com/users/Srinith074/repos?per_page=100&sort=updated',
        {
          headers,
          next: { revalidate: 3600 },
        }
      ),
    ]);

    if (!profileResponse.ok || !reposResponse.ok) {
      throw new Error('GitHub API unavailable');
    }

    const profile = await profileResponse.json();
    const repos = await reposResponse.json();

    const languages = [
      ...new Set(
        repos
          .filter((repo: any) => !repo.fork)
          .map((repo: any) => repo.language)
          .filter(Boolean)
      ),
    ];

    return NextResponse.json({
      username: profile.login,
      avatar: profile.avatar_url,
      repositories: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      languages,
      stars: repos.reduce(
        (total: number, repo: any) =>
          total + repo.stargazers_count,
        0
      ),
      profileUrl: profile.html_url,
    });
  } catch {
    return NextResponse.json(
      { error: 'GitHub statistics unavailable' },
      { status: 503 }
    );
  }
}
