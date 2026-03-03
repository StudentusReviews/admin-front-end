export interface RequestItem {
  id: string
  userId: string
  domain: string
  university: string
  comment: string
}

export interface FetchRequestsParams {
  search?: string
  page?: number
  limit?: number
}

export interface RequestMeta {
  totalItems: number
  totalPages: number
  currentPage: number
  itemsPerPage: number
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: RequestMeta
}
