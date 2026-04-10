// server/api/courses/index.ts
import type { Course } from '~/types'
// import { defineCachedEventHandler } from '#imports'

// Используем встроенное кэширование Nuxt
export default defineCachedEventHandler(async () => {
  try {
    const courses = await fetchCourses()
    return courses
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Internal Server Error',
      message: 'Failed to fetch courses'
    })
  }
}, {
  maxAge: 5 * 60, // Кэшировать на 5 минут
  swr: true, // Включить stale-while-revalidate
  getKey: () => 'courses-list' // Уникальный ключ для кэша
})

// import type { Course } from '~/types'

// Функция для получения курсов с внешнего API
async function fetchCourses(): Promise<Course[]> {
  const response = await fetch('http://localhost:8080/courses')
  if (!response.ok) {
    console.log(response.body)
    throw new Error('Failed to fetch courses')
  }
  return response.json()
}

// // GET /api/courses - получение списка всех курсов
// export default defineEventHandler(async (event) => {
//   try {
//     const courses = await fetchCourses()
//     return courses
//   } catch (error) {
//     throw createError({
//       statusCode: 500,
//       statusMessage: 'Internal Server Error',
//       message: 'Failed to fetch courses'
//     })
//   }
// })




// import type { Course } from '~/types'

// const courses: Course[] = [{
//   id: 1,
//   name: 'Alex Smith',
//   description: 'alex.smith@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=1'
//   },
//   status: 'subscribed',
//   location: 'New York, USA'
// }, {
//   id: 2,
//   name: 'Jordan Brown',
//   description: 'jordan.brown@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=2'
//   },
//   status: 'unsubscribed',
//   location: 'London, UK'
// }, {
//   id: 3,
//   name: 'Taylor Green',
//   description: 'taylor.green@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=3'
//   },
//   status: 'bounced',
//   location: 'Paris, France'
// }, {
//   id: 4,
//   name: 'Morgan White',
//   description: 'morgan.white@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=4'
//   },
//   status: 'subscribed',
//   location: 'Berlin, Germany'
// }, {
//   id: 5,
//   name: 'Casey Gray',
//   description: 'casey.gray@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=5'
//   },
//   status: 'subscribed',
//   location: 'Tokyo, Japan'
// }, {
//   id: 6,
//   name: 'Jamie Johnson',
//   description: 'jamie.johnson@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=6'
//   },
//   status: 'subscribed',
//   location: 'Sydney, Australia'
// }, {
//   id: 7,
//   name: 'Riley Davis',
//   description: 'riley.davis@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=7'
//   },
//   status: 'subscribed',
//   location: 'New York, USA'
// }, {
//   id: 8,
//   name: 'Kelly Wilson',
//   description: 'kelly.wilson@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=8'
//   },
//   status: 'subscribed',
//   location: 'London, UK'
// }, {
//   id: 9,
//   name: 'Drew Moore',
//   description: 'drew.moore@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=9'
//   },
//   status: 'bounced',
//   location: 'Paris, France'
// }, {
//   id: 10,
//   name: 'Jordan Taylor',
//   description: 'jordan.taylor@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=10'
//   },
//   status: 'subscribed',
//   location: 'Berlin, Germany'
// }, {
//   id: 11,
//   name: 'Morgan Anderson',
//   description: 'morgan.anderson@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=11'
//   },
//   status: 'subscribed',
//   location: 'Tokyo, Japan'
// }, {
//   id: 12,
//   name: 'Casey Thomas',
//   description: 'casey.thomas@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=12'
//   },
//   status: 'unsubscribed',
//   location: 'Sydney, Australia'
// }, {
//   id: 13,
//   name: 'Jamie Jackson',
//   description: 'jamie.jackson@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=13'
//   },
//   status: 'unsubscribed',
//   location: 'New York, USA'
// }, {
//   id: 14,
//   name: 'Riley White',
//   description: 'riley.white@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=14'
//   },
//   status: 'unsubscribed',
//   location: 'London, UK'
// }, {
//   id: 15,
//   name: 'Kelly Harris',
//   description: 'kelly.harris@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=15'
//   },
//   status: 'subscribed',
//   location: 'Paris, France'
// }, {
//   id: 16,
//   name: 'Drew Martin',
//   description: 'drew.martin@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=16'
//   },
//   status: 'subscribed',
//   location: 'Berlin, Germany'
// }, {
//   id: 17,
//   name: 'Alex Thompson',
//   description: 'alex.thompson@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=17'
//   },
//   status: 'unsubscribed',
//   location: 'Tokyo, Japan'
// }, {
//   id: 18,
//   name: 'Jordan Garcia',
//   description: 'jordan.garcia@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=18'
//   },
//   status: 'subscribed',
//   location: 'Sydney, Australia'
// }, {
//   id: 19,
//   name: 'Taylor Rodriguez',
//   description: 'taylor.rodriguez@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=19'
//   },
//   status: 'bounced',
//   location: 'New York, USA'
// }, {
//   id: 20,
//   name: 'Morgan Lopez',
//   description: 'morgan.lopez@example.com',
//   logo_path: {
//     src: 'https://i.pravatar.cc/128?u=20'
//   },
//   status: 'subscribed',
//   location: 'London, UK'
// }]

// export default eventHandler(async () => {
//   return courses
// })
