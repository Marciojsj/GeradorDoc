import { create } from 'zustand'
import { defaultValues } from '../utils/templates'
import type { ReadmeFormValues } from '../types/readme.types'

export type PreviewMode = 'visual' | 'markdown'
export type ActiveTab = 'form' | 'preview'
export type ThemeMode = 'dark' | 'light'

interface ReadmeStore {
  formData: ReadmeFormValues
  setFormData: (values: ReadmeFormValues) => void
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
  previewMode: PreviewMode
  setPreviewMode: (mode: PreviewMode) => void
  activeTab: ActiveTab
  setActiveTab: (tab: ActiveTab) => void
}

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') {
    return 'dark'
  }
  const stored = window.localStorage.getItem('rg-theme')
  return stored === 'light' || stored === 'dark' ? stored : 'dark'
}

export const useReadmeStore = create<ReadmeStore>((set) => ({
  formData: defaultValues,
  setFormData: (values) => set({ formData: values }),
  theme: getInitialTheme(),
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
  previewMode: 'visual',
  setPreviewMode: (mode) => set({ previewMode: mode }),
  activeTab: 'form',
  setActiveTab: (tab) => set({ activeTab: tab }),
}))
