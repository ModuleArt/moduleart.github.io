import { Platform } from '@/enums/Platform'

export const getPlatformIcon = (platform: Platform): string => {
  switch (platform) {
    case Platform.ios:
    case Platform.mac:
      return '/assets/images/icons/google-material-icons/ic:baseline-apple.svg'
    case Platform.android:
      return '/assets/images/icons/google-material-icons/ic:baseline-android.svg'
    case Platform.win:
      return '/assets/images/icons/google-material-icons/ic:baseline-window.svg'
  }
}
