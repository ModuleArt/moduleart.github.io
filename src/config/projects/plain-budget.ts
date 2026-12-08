import { Project } from '@/interfaces/Project'
import { Platform } from '@/enums/Platform'
import { FileExtension } from '@/enums/FileExtension'

export const Project_PlainBudget: Project = {
  title: 'PlainBudget',
  shortDescription: 'Track your expenses and income. A simple app that helps you keep an eye on your finances.',
  href: '/plainbudget',
  appIcon: '/assets/images/projects/plain-budget/icon.webp',
  images: ['/assets/images/projects/plain-budget/main.webp'],
  githubPath: 'ModuleArt/plain-budget',
  downloads: [
    { platform: Platform.ios, fileExtension: FileExtension.dmg, requirements: 'iOS 16.4+' },
    { platform: Platform.mac, fileExtension: FileExtension.dmg, requirements: 'macOS 11+' },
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
    {
      name: 'Terms of Use',
      href: '/terms-of-use',
      lastUpdated: 'December 8, 2026',
      developer: 'Yevhenii Volynko',
      body: [
        {
          header: [
            'By downloading, accessing, or using PlainBudget (the "App"), you agree to these Terms of Use ("Terms"). If you do not agree, do not use the App.',
          ],
        },
        {
          title: '1. Eligibility & Account Registration',
          list: [
            'You must be at least 16 years old (or the minimum age of digital consent in your jurisdiction) to use the App.',
            'An account is required to use the App via Sign in with Apple or Google Sign-In. You are responsible for maintaining the security of your device and sign-in credentials.',
          ],
        },
        {
          title: '2. License & Acceptable Use',
          header: [
            'We grant you a personal, non-exclusive, non-transferable, revocable license to use the App for personal expense tracking. You agree not to:',
          ],
          list: [
            'Reverse engineer, decompile, modify, or attempt to extract the source code of the App.',
            'Use the App for any unlawful purpose or interfere with its servers, cloud infrastructure, or security mechanisms.',
            'Misuse export, import, or sync features to introduce malicious code or overload our systems.',
          ],
        },
        {
          title: '3. Subscriptions & In-App Purchases',
          list: [
            'PlainBudget offers free features alongside optional paid subscriptions and/or one-time lifetime upgrades (such as Pro Monthly, Pro Annual, or Pro Lifetime) billed through the Apple App Store.',
            'Auto-Renewal: Subscriptions automatically renew unless canceled at least 24 hours before the end of the current billing period in your Apple ID settings.',
            'Refunds: All payments and refund requests are handled directly by Apple under their respective store policies.',
          ],
        },
        {
          title: '4. User Content & Backups',
          list: [
            'You retain ownership of all financial entries, notes, categories, and files ("User Content") you enter or import into the App.',
            'While we use cloud sync to help keep your records available across sessions, you are responsible for maintaining your own backups (such as exporting your data) for critical financial records.',
          ],
        },
        {
          title: '5. No Financial, Tax, or Legal Advice',
          header: [
            'PlainBudget is a personal organization and calculation tool only. Nothing in the App constitutes financial, accounting, tax, investment, or legal advice. Always verify calculations and consult a qualified professional before making financial or tax decisions.',
          ],
        },
        {
          title: '6. Intellectual Property',
          header: [
            'All App software, UI design, graphics, branding, and custom components (excluding your User Content and open-source libraries governed by their respective licenses) are owned by Yevhenii Volynko and protected by applicable intellectual property laws.',
          ],
        },
        {
          title: '7. Termination',
          header: [
            'You may stop using the App and delete your account at any time [via in-app settings or] by contacting module.art.team@gmail.com. We reserve the right to suspend or terminate access if you violate these Terms.',
          ],
        },
        {
          title: '8. Disclaimers & Limitation of Liability',
          list: [
            'The App is provided "AS IS" and "AS AVAILABLE" without warranties of any kind, express or implied, including uninterrupted availability, error-free calculations, or data accuracy.',
            'To the maximum extent permitted by law, Yevhenii Volynko shall not be liable for any indirect, incidental, consequential, or data-loss damages arising from your use of the App, or for any total liability exceeding the amount you paid for the App in the 12 months preceding the claim.',
          ],
        },
        {
          title: '9. Apple App Store Terms',
          header: [
            'If you downloaded the App from the Apple App Store, you acknowledge that these Terms are between you and Yevhenii Volynko, not Apple. Apple has no obligation to furnish maintenance or support, and Apple and its subsidiaries are third-party beneficiaries of these Terms with the right to enforce them against you.',
          ],
        },
        {
          title: '10. Governing Law',
          header: ['These Terms are governed by the laws of Ukraine, without regard to conflict-of-law principles.'],
        },
        {
          header: ['We may update these Terms from time to time; continued use of the App after updates constitutes acceptance of the revised Terms.'],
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
        { text: 'Privacy policy', href: '/plainbudget/privacy-policy', internal: true },
        { text: 'Terms of Use', href: '/plainbudget/terms-of-use', internal: true },
      ],
    },
  ],
}
