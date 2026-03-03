import type { RequestItem } from '@/types/request'

const universities = [
  'Київський національний університет',
  'Львівська політехніка',
  'Харківський національний університет',
  'КПІ ім. Ігоря Сікорського'
]
const domains = ['knu.ua', 'lpnu.ua', 'karazin.ua', 'kpi.ua']
const defaultComment =
  'Вітаю! Додайте, будь ласка, мій університет. Це один із найбільших ВНЗ у моєму місті, і багато '
  + 'моїх одногрупників теж хотіли б користуватися вашою платформою. Дякую!'

const generateId = (length: number) =>
  [...Array(length)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')

const hardcodedRequests: RequestItem[] = [
  {
    id: 'ebb98166-f571-4226-b923-d17f8658ffae',
    userId: '94300f73-0fb9-4dd1-bdf5-6e6712a9f716',
    domain: 'knu.ua',
    university: 'Київський національний університет імені Т. Г. Шевченка',
    comment: defaultComment
  },
  {
    id: '9588f961-2',
    userId: '09eb62ae-7c2-bdf5-6e6712a9f716',
    domain: 'kpi.ua',
    university: 'КПІ ім. Ігоря Сікорського',
    comment: defaultComment
  }
]

const generatedRequests: RequestItem[] = Array.from({ length: 65 }, () => {
  const uniIndex = Math.floor(Math.random() * universities.length)
  return {
    id: `${generateId(8)}-${generateId(4)}`,
    userId: `${generateId(8)}-${generateId(3)}-${generateId(4)}-${generateId(12)}`,
    domain: domains[uniIndex]!,
    university: universities[uniIndex]!,
    comment: defaultComment
  }
})

export const mockRequestsDb: RequestItem[] = [...hardcodedRequests, ...generatedRequests]
