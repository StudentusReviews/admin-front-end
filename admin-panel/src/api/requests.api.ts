import { mockRequestsDb } from '@/mocks/requests'
import type { FetchRequestsParams, PaginatedResponse, RequestItem } from '@/types/request'

export const fetchRequestsFromMock = async (params: FetchRequestsParams): Promise<PaginatedResponse<RequestItem>> => {
  const { search = '', page = 1, limit = 6 } = params

  await new Promise(resolve => setTimeout(resolve, 500))

  let filteredData = mockRequestsDb

  if (search.trim()) {
    const searchTerms = search.toLowerCase().split(' ').filter(term => term !== '')

    filteredData = mockRequestsDb.filter(item => {
      return searchTerms.every(term =>
        item.id.toLowerCase().includes(term) ||
        item.university.toLowerCase().includes(term) ||
        item.userId.toLowerCase().includes(term)
      )
    })
  }

  const totalItems = filteredData.length
  const totalPages = Math.ceil(totalItems / limit) || 1

  const startIndex = (page - 1) * limit
  const paginatedData = filteredData.slice(startIndex, Math.min(startIndex + limit, totalItems))

  return {
    data: paginatedData,
    meta: {
      totalItems,
      totalPages,
      currentPage: page,
      itemsPerPage: limit
    }
  }
}
