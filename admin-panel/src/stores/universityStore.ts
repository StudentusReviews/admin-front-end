import { defineStore } from 'pinia'
import { fetchUniversitiesFromMock } from '@/api/universities.api'
import type { UniversityItem } from '@/types/university'

interface UniversityState {
  searchQuery: string
  itemsPerPage: number
  currentPage: number
  totalItems: number
  totalPages: number
  items: UniversityItem[]
  isLoading: boolean
}

export const useUniversityStore = defineStore('universities', {
  state: (): UniversityState => ({
    searchQuery: '',
    itemsPerPage: 6,
    currentPage: 1,
    totalItems: 0,
    totalPages: 0,
    items: [],
    isLoading: false
  }),

  actions: {
    async fetchUniversities() {
      this.isLoading = true
      try {
        const response = await fetchUniversitiesFromMock({
          search: this.searchQuery,
          page: this.currentPage,
          limit: this.itemsPerPage
        })
        this.items = response.data
        this.totalItems = response.meta.totalItems
        this.totalPages = response.meta.totalPages
      } catch (error) {
        console.error('Помилка:', error)
      } finally {
        this.isLoading = false
      }
    }
  }
})
