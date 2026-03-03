import { mockUniversitiesDb } from '@/mocks/universities'
import type { FetchUniversitiesParams, PaginatedUniversityResponse } from '@/types/university'

export const fetchUniversitiesFromMock = async (params: FetchUniversitiesParams): Promise<PaginatedUniversityResponse> => {
  const { search = '', page = 1, limit = 6 } = params

  await new Promise(resolve => setTimeout(resolve, 500))

  let filteredData = mockUniversitiesDb

  if (search.trim()) {
    const searchTerms = search.toLowerCase().split(' ').filter(term => term !== '')
    filteredData = mockUniversitiesDb.filter(item => {
      return searchTerms.every(term =>
        item.id.toLowerCase().includes(term) ||
        item.name.toLowerCase().includes(term) ||
        item.domain.toLowerCase().includes(term)
      )
    })
  }

  const totalItems = filteredData.length
  const totalPages = Math.ceil(totalItems / limit) || 1
  const startIndex = (page - 1) * limit

  return {
    data: filteredData.slice(startIndex, Math.min(startIndex + limit, totalItems)),
    meta: { totalItems, totalPages, currentPage: page, itemsPerPage: limit }
  }
}
