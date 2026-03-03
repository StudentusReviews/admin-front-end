import { defineStore } from 'pinia'
import { fetchRequestsFromMock } from '@/api/requests.api'
import type { RequestItem } from '@/types/request'

interface RequestsState {
  searchQuery: string
  itemsPerPage: number
  currentPage: number
  totalItems: number
  totalPages: number
  items: RequestItem[]
  isLoading: boolean
  filters: Record<string, any>
}

export const useRequestsStore = defineStore('requests', {
  state: (): RequestsState => ({
    searchQuery: '',
    itemsPerPage: 6,
    currentPage: 1,
    totalItems: 0,
    totalPages: 0,
    items: [],
    isLoading: false,
    filters: {}
  }),

  actions: {
    async fetchRequests() {
      this.isLoading = true

      try {
        const response = await fetchRequestsFromMock({
          search: this.searchQuery,
          page: this.currentPage,
          limit: this.itemsPerPage
        })

        this.items = response.data
        this.totalItems = response.meta.totalItems
        this.totalPages = response.meta.totalPages

      } catch (error) {
        console.error('Помилка завантаження даних:', error)
      } finally {
        this.isLoading = false
      }
    },

    async rejectRequest(id: string, reason: string) {
      this.isLoading = true;
      try {
        await new Promise(resolve => setTimeout(resolve, 500));

        // In future: await api.post(`/requests/${id}/reject`, { reason });
        console.log(`Заявку ${id} відхилено. Причина: ${reason || 'Без причини'}`);

        this.items = this.items.filter(item => item.id !== id);
        this.totalItems--;

        if (this.items.length === 0 && this.currentPage > 1) {
          this.currentPage--;
        }

        await this.fetchRequests();

      } catch (error) {
        console.error('Помилка при відхиленні:', error);
      } finally {
        this.isLoading = false;
      }
    },

    setFilters(newFilters: Record<string, any>) {
      this.filters = newFilters;
      this.currentPage = 1;
      this.fetchRequests();
    }
  }
})
