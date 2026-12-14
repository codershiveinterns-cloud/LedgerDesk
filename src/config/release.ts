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
  contactEmail: 'sushilcodershive@gmail.com',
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
      filename: 'LedgerDesk-Enterprise-Setup.exe',
      downloadPath: '/downloads/LedgerDesk-Enterprise-Setup.exe',
      description: 'Standard Windows desktop installer packaged with Electron Builder.',
      primary: true,
    },
    {
      id: 'windows-portable',
      title: 'Windows Portable (.exe)',
      platform: 'Windows Portable',
      filename: 'LedgerDesk-Enterprise-Portable.exe',
      downloadPath: '/downloads/LedgerDesk-Enterprise-Portable.exe',
      description: 'Standalone executable version that runs directly without installation.',
      primary: false,
    },
  ] as InstallerFile[],
};
