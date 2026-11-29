const params = { author: 'Daniel Bugl', sortBy: 'title', sortOrder: 'ascending' }
console.log('query string:', new URLSearchParams(params).toString())
console.log('with undefined:', new URLSearchParams({ author: undefined }).toString())

const res = await fetch('http://localhost:3001/api/v1/posts?' + new URLSearchParams(params))
const posts = await res.json()
console.log('status:', res.status)
console.log('titles:', posts.map((p) => p.title))
