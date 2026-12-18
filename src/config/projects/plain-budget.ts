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
      lastUpdated: 'December 8, 2026',
      developer: 'Yevhenii Volynko',
      body: [
        {
          header: [
            'PlainBudget ("we," "our," or "us") is an expense tracking application for iOS and macOS. This Privacy Policy explains what data we collect, how it is stored and shared, and your rights.',
          ],
        },
        {
          title: '1. Data We Collect',
          list: [
            'Account Information: An account is required to use PlainBudget. When you sign in via Sign in with Apple or Google Sign-In, we receive your email address.',
            'Expense & App Data: Transactions, accounts, categories, debts, user settings, currency settings, feedback messages, and files you import or export (such .zip archives).',
            'Subscription Status: In-app purchases and subscriptions are processed by Apple App Store and managed via RevenueCat. We do not receive or store your full payment card details.',
            'Device & Connectivity Info: Basic device metadata (OS version, device model, app version, locale) and network status to support localization and offline/online syncing.',
            'Notifications & Widgets: Push notification tokens (if enabled) and summary expense data displayed on home/lock screen widgets (if added).',
          ],
          footer: ['We do not use third-party analytics, crash-reporting, or advertising tracking SDKs.'],
        },
        {
          title: '2. Storage, Hosting & Security',
          list: [
            'Cloud Hosting (USA): Your account and synced expense data are stored on cloud servers hosted in the United States via Supabase. If you access the app from outside the United States, your data is transferred to and processed in the U.S.',
            'Local Device Storage: App data and preferences are cached locally on your device (via SQLite and MMKV) for offline access and performance.',
            "Biometric Lock: Optional Face ID / Touch ID locking is handled strictly by your device's operating system. We never access or store your biometric data.",
          ],
        },
        {
          title: '3. How We Use & Share Data',
          header: [
            'We use your data solely to operate PlainBudget, sync your records across sessions and verify subscriptions. We do not sell or rent your personal or financial data.',
            'We share data only with essential infrastructure providers or when you explicitly initiate an action:',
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
          list: [
            'Retention & Deletion: Cloud data is retained while your account remains active. Local cached data remains until you log out, clear app storage, or uninstall the app. You may delete your account and associated cloud data at any time [via in-app account settings or] by emailing module.art.team@gmail.com.',
            'Your Rights: Depending on your jurisdiction (such as the EEA, UK, or California), you may request access to, correction of, export of, or deletion of your personal data, and manage permissions (notifications, biometrics) in your device settings.',
          ],
        },
        {
          title: '5. Children',
          header: ['PlainBudget is not intended for children under 16 years of age, and we do not knowingly collect data from children.'],
        },
        {
          header: [
            'We may update this policy occasionally and will revise the "Last Updated" date when changes occur.',
            'For any privacy questions or deletion requests, contact module.art.team@gmail.com.',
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
        { text: 'Terms of Use', href: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula' },
        { text: 'Privacy Policy', href: '/plainbudget/privacy-policy', internal: true },
      ],
    },
  ],
}
