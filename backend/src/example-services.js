import 'dotenv/config'
import mongoose from 'mongoose'
import { initDatabase } from './db/init.js'
import {
  createPost,
  listAllPosts,
  listPostsByAuthor,
  listPostsByTag,
  getPostById,
  updatePost,
  deletePost,
} from './services/posts.js'

await initDatabase()

const created = await createPost({
  title: 'Service layer demo',
  author: 'Alok',
  contents: 'Created through createPost().',
  tags: ['demo', 'nodejs'],
})
console.log('1. created id:', created._id.toString())

const all = await listAllPosts()
console.log('2. total posts:', all.length)

const byAuthor = await listPostsByAuthor('Alok')
console.log('3. posts by Alok:', byAuthor.length)

const byTag = await listPostsByTag('nodejs', {
  sortBy: 'title',
  sortOrder: 'ascending',
})
console.log('4. titles tagged nodejs:', byTag.map((p) => p.title))

const one = await getPostById(created._id)
console.log('5. fetched title:', one.title)

const updated = await updatePost(created._id, { title: 'Updated title' })
console.log('6. updated title:', updated.title, '| author kept:', updated.author)

const result = await deletePost(created._id)
console.log('7. deletedCount:', result.deletedCount)

await mongoose.disconnect()
