import type { UniversityItem } from '@/types/university'

const generateId = (length: number) =>
  [...Array(length)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')

const hardcodedUniversities: UniversityItem[] = [
  { id: '9588f961-1', name: 'КНУ Шевченка', domain: 'knu.ua' },
  { id: '9588f961-2', name: 'КПІ ім. Ігоря Сікорського', domain: 'kpi.ua' }
]

const generatedUniversities: UniversityItem[] = Array.from({ length: 65 }, (_, i) => ({
  id: `${generateId(8)}-${generateId(4)}...`,
  name: `Університет #${1000 + i}`,
  domain: `uni${i}.edu.ua`
}))

export const mockUniversitiesDb: UniversityItem[] = [...hardcodedUniversities, ...generatedUniversities]
