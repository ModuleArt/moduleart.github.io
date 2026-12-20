import { Project } from '@/interfaces/Project'
import { Platform } from '@/enums/Platform'
import { FileExtension } from '@/enums/FileExtension'

export const Project_PlainBudget: Project = {
  title: 'PlainBudget',
  shortDescription: 'Track your expenses and income. A simple app that helps you keep an eye on your finances.',
  href: '/plainbudget',
  appIcon: '/assets/images/projects/plain-budget/icon.webp',
  favicon: {
    light: '/assets/images/projects/plain-budget/favicon.png',
    dark: '/assets/images/projects/plain-budget/favicon.png',
  },
  images: ['/assets/images/projects/plain-budget/main.webp'],
  githubPath: 'ModuleArt/plain-budget',
  downloads: [
    { platform: Platform.ios, fileExtension: FileExtension.dmg, requirements: 'iOS 16.4+' },
    { platform: Platform.mac, fileExtension: FileExtension.dmg, requirements: 'macOS 12.0+' },
  ],
  documents: [
    {
      name: 'Privacy policy',
      href: '/privacy-policy',
      lastUpdated: 'December 20, 2026',
      developer: 'Yevhenii Volynko',
      body: [
        {
          header: [
            {
              body: 'PlainBudget ("we," "our," or "us") is an expense tracking application for iOS and macOS. This Privacy Policy explains what data we collect, how it is stored and shared, and your rights.',
            },
          ],
        },
        {
          title: '1. Data We Collect',
          header: [
            {
              title: 'Account Information',
              body: 'An account is required to use PlainBudget. When you sign in via Sign in with Apple or Google Sign-In, we receive your email address.',
            },
            {
              title: 'Expense & App Data',
              body: 'Transactions, accounts, categories, debts, user settings, currency settings, feedback messages, and files you import or export (such as .zip archives).',
            },
            {
              title: 'Subscription Status',
              body: 'In-app purchases and subscriptions are processed by Apple App Store and managed via RevenueCat. We do not receive or store your full payment card details.',
            },
            {
              title: 'Device & Connectivity Info',
              body: 'Basic device metadata (OS version, device model, app version, locale) and network status to support localization and offline/online syncing.',
            },
            {
              title: 'Notifications & Widgets',
              body: 'Push notification tokens (if enabled) and summary expense data displayed on home/lock screen widgets (if added).',
            },
          ],
          footer: [{ body: 'We do not use third-party analytics, crash-reporting, or advertising tracking SDKs.' }],
        },
        {
          title: '2. Storage, Hosting & Security',
          header: [
            {
              title: 'Cloud Hosting (USA)',
              body: 'Your account and synced expense data are stored on cloud servers hosted in the United States via Supabase. If you access the app from outside the United States, your data is transferred to and processed in the U.S.',
            },
            {
              title: 'Local Device Storage',
              body: 'App data and preferences are cached locally on your device (via SQLite and MMKV) for offline access and performance.',
            },
            {
              title: 'Biometric Lock',
              body: "Optional Face ID / Touch ID locking is handled strictly by your device's operating system. We never access or store your biometric data.",
            },
          ],
        },
        {
          title: '3. How We Use & Share Data',
          header: [
            {
              body: 'We use your data solely to operate PlainBudget, sync your records across sessions, and verify subscriptions. We do not sell or rent your personal or financial data.',
            },
            {
              body: 'We share data only with essential infrastructure providers or when you explicitly initiate an action:',
            },
          ],
          list: [
            'Supabase (USA): Cloud database and authentication.',
            'RevenueCat: Subscription and entitlement verification.',
            'Apple & Google: Sign-in authentication, app store billing, push notifications, and OS features (such as widgets or biometrics).',
            'User-Initiated Exports: Files you export or share are sent only to the apps or recipients you choose.',
          ],
        },
        {
          title: '4. Data Retention & Your Rights',
          header: [
            {
              title: 'Retention & Deletion',
              body: 'Cloud data is retained while your account remains active. Local cached data remains until you log out, clear app storage, or uninstall the app.',
            },
            {
              title: 'How to Delete Your Account',
              body: 'You can permanently delete your account at any time by following these steps in the app:',
            },
          ],
          list: ['Open PlainBudget.', 'Go to Profile.', 'Tap Manage profile.', 'Select the option to delete your account and confirm.'],
          footer: [
            { body: 'Alternatively, you may request account deletion by emailing module.art.team@gmail.com.' },
            {
              title: 'What Is Deleted',
              body: 'When your account is deleted, all of your associated data is permanently deleted, including your account information (email address), transactions, accounts, categories, debts, user and currency settings, feedback messages, push notification tokens, and all synced cloud records. Local cached data on your device is also removed when you log out or uninstall the app. This action is irreversible.',
            },
            {
              title: 'Your Rights',
              body: 'Depending on your jurisdiction (such as the EEA, UK, or California), you may request access to, correction of, export of, or deletion of your personal data, and manage permissions (notifications, biometrics) in your device settings.',
            },
          ],
        },
        {
          title: '5. Children',
          header: [{ body: 'PlainBudget is not intended for children under 16 years of age, and we do not knowingly collect data from children.' }],
        },
        {
          header: [
            { body: 'We may update this policy occasionally and will revise the "Last Updated" date when changes occur.' },
            { body: 'For any privacy questions or deletion requests, contact module.art.team@gmail.com.' },
          ],
        },
      ],
    },
  ],
  footerLinks: [
    {
      groupName: 'Developed by Eugene Volynko',
      links: [
        { text: 'GitHub', href: 'https://github.com/Beelink' },
        { text: 'LinkedIn', href: 'https://www.linkedin.com/in/eugene-volynko' },
      ],
    },
    {
      groupName: 'PlainBudget',
      links: [
        { text: 'Terms of Use (iOS)', href: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula' },
        { text: 'Terms of Use (Android)', href: 'https://play.google.com/about/play-terms.html' },
        { text: 'Privacy Policy', href: '/plainbudget/privacy-policy', internal: true },
      ],
    },
  ],
}
