export interface UniversityItem {
  id: string
  name: string
  domain: string
}

export interface FetchUniversitiesParams {
  search?: string
  page?: number
  limit?: number
}

export interface UniversityMeta {
  totalItems: number
  totalPages: number
  currentPage: number
  itemsPerPage: number
}

export interface PaginatedUniversityResponse {
  data: UniversityItem[]
  meta: UniversityMeta
}
