export interface InstallerFile {
  id: string;
  title: string;
  platform: string;
  filename: string;
  downloadPath: string;
  description: string;
  primary?: boolean;
}

export const SITE_INFO = {
  softwareName: 'LedgerDesk',
  subtitle: 'Desktop Accounting & Invoice Generator Software',
  contactEmail: 'support@ultraledgerdesk.com',
  directExeUrl:
    'https://github.com/codershiveinterns-cloud/LedgerDeskDesktop/releases/download/v0.1.0/LedgerDesk-Setup.exe',
  exeFilename: 'LedgerDesk-Setup.exe',
  releaseVersion: 'v0.1.0',
  platforms: 'Windows (Primary) • Architecture ready for macOS & Linux',
  offlineNote: 'Works completely offline without internet for core accounting & invoicing',
  techStack: [
    'Electron',
    'React.js',
    'TypeScript',
    'Node.js',
    'SQLite',
    'Prisma ORM',
    'Tailwind CSS',
    'PDF Generation Engine',
    'Electron Builder',
  ],
  installers: [
    {
      id: 'windows-installer',
      title: 'Windows Installer (.exe)',
      platform: 'Windows 10 / 11 (64-bit)',
      filename: 'LedgerDesk-Setup.exe',
      downloadPath:
        'https://github.com/codershiveinterns-cloud/LedgerDeskDesktop/releases/download/v0.1.0/LedgerDesk-Setup.exe',
      description: 'Official LedgerDesk v0.1.0 Windows desktop installer packaged with Electron Builder.',
      primary: true,
    },
  ] as InstallerFile[],
};
