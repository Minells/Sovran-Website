import { project } from './project';

/** The extension release the site links to, read from GitHub when the site is built. */
export interface Release {
  version: string;
  tag: string;
  /** Publication date, `YYYY-MM-DD`. */
  date: string;
  /** The release page with notes and assets. */
  url: string;
  /** Direct download of the VSIX. */
  vsix: string;
  /** The `.sha256` file published next to the VSIX, when there is one. */
  checksum?: string;
  /** False when the build fell back to the pinned release below. */
  live: boolean;
}

const repository = project.repository;
const downloads = `${repository}/releases/download/`.toLowerCase();

/** Used when GitHub cannot be reached at build time. Update it with each extension release. */
export const pinnedRelease: Release = {
  version: '1.2.0',
  tag: 'v1.2.0',
  date: '2026-12-18',
  url: `${repository}/releases/tag/v1.2.0`,
  vsix: `${repository}/releases/download/v1.2.0/sovran-1.2.0.vsix`,
  checksum: `${repository}/releases/download/v1.2.0/sovran-1.2.0.vsix.sha256`,
  live: false,
};

interface GitHubRelease {
  tag_name?: unknown;
  html_url?: unknown;
  published_at?: unknown;
  draft?: unknown;
  assets?: { name?: unknown; browser_download_url?: unknown }[];
}

const isDownload = (value: unknown): value is string => typeof value === 'string' && value.toLowerCase().startsWith(downloads);

function parse(data: GitHubRelease): Release {
  const tag = typeof data.tag_name === 'string' ? data.tag_name : '';
  const version = /^v(\d+\.\d+\.\d+)$/.exec(tag)?.[1];
  if (!version || data.draft === true) throw new Error(`unexpected tag ${JSON.stringify(data.tag_name)}`);
  const url = typeof data.html_url === 'string' && data.html_url.toLowerCase().startsWith(`${repository}/releases/`.toLowerCase()) ? data.html_url : undefined;
  const date = typeof data.published_at === 'string' ? data.published_at.slice(0, 10) : '';
  if (!url || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('missing release page or date');
  const asset = (name: string) => data.assets?.find((item) => item.name === name)?.browser_download_url;
  const vsix = asset(`sovran-${version}.vsix`);
  if (!isDownload(vsix)) throw new Error(`no sovran-${version}.vsix asset`);
  const checksum = asset(`sovran-${version}.vsix.sha256`);
  return { version, tag, date, url, vsix, checksum: isDownload(checksum) ? checksum : undefined, live: true };
}

async function load(): Promise<Release> {
  if (process.env.SOVRAN_RELEASE_OFFLINE === '1') return pinnedRelease;
  const owner = repository.replace('https://github.com/', '');
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'User-Agent': 'sovran-website-build' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  try {
    const response = await fetch(`https://api.github.com/repos/${owner}/releases/latest`, { headers, signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return parse(await response.json() as GitHubRelease);
  } catch (error) {
    // CI sets this so that a deploy never goes back to an older pinned release when GitHub cannot be reached.
    if (process.env.SOVRAN_RELEASE_REQUIRED === '1') throw new Error('Could not read the latest Sovran release from GitHub', { cause: error });
    console.warn(`[release] Using pinned ${pinnedRelease.tag}: ${error instanceof Error ? error.message : String(error)}`);
    return pinnedRelease;
  }
}

let cached: Promise<Release> | undefined;
/** The latest published release, fetched once per build. */
export const latestRelease = () => (cached ??= load());

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
