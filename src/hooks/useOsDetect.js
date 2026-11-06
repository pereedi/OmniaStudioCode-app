import { useMemo } from 'react'

/**
 * Detects the user's operating system from the browser's User Agent.
 * Returns one of: 'mac' | 'windows' | 'linux' | 'ios' | 'android' | 'unknown'
 */
export function useOsDetect() {
  return useMemo(() => {
    const ua = navigator.userAgent || navigator.platform || ''
    const platform = navigator.platform || ''

    if (/Mac/i.test(platform) || /Macintosh|MacIntel|MacPPC|Mac68K/i.test(ua)) {
      return 'mac'
    }
    if (/Win/i.test(platform) || /Win32|Win64|Windows|WinCE/i.test(ua)) {
      return 'windows'
    }
    if (/Linux/i.test(platform) && !/Android/i.test(ua)) {
      return 'linux'
    }
    if (/Android/i.test(ua)) {
      return 'android'
    }
    if (/iPhone|iPad|iPod/i.test(ua)) {
      return 'ios'
    }
    return 'unknown'
  }, [])
}

/**
 * Returns the best download config for the user's OS.
 */
export function useOsDownload() {
  const os = useOsDetect()

  const downloads = {
    mac: {
      label: 'Download for macOS',
      sublabel: 'Universal (.dmg)',
      icon: 'apple',
      href: '/downloads/OmniaStudioCode-1.0.0-macOS.dmg',
      fileName: 'OmniaStudioCode-1.0.0-macOS.dmg',
      isPrimary: true,
    },
    windows: {
      label: 'Download for Windows',
      sublabel: 'x64 (.exe installer)',
      icon: 'windows',
      href: '/downloads/OmniaStudioCode-1.0.1-Setup.exe',
      fileName: 'OmniaStudioCode-1.0.1-Setup.exe',
      isPrimary: true,
    },
    linux: {
      label: 'Download for Linux',
      sublabel: '.deb / .rpm / tar.gz',
      icon: 'linux',
      href: '#download',
      isPrimary: true,
    },
    ios: {
      label: 'Open in Browser',
      sublabel: 'Web IDE (mobile)',
      icon: 'web',
      href: '#',
      isPrimary: false,
    },
    android: {
      label: 'Open in Browser',
      sublabel: 'Web IDE (mobile)',
      icon: 'web',
      href: '#',
      isPrimary: false,
    },
    unknown: {
      label: 'Download Omnia Studio Code',
      sublabel: 'macOS · Windows · Linux',
      icon: 'download',
      href: '#download',
      isPrimary: true,
    },
  }

  return { os, download: downloads[os] || downloads.unknown }
}
