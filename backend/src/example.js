import 'dotenv/config'
import mongoose from 'mongoose'
import { initDatabase } from './db/init.js'
import { Post } from './db/models/post.js'

await initDatabase()

// 1. Create a document and save it
const post = new Post({
  title: 'Hello Mongoose!',
  author: 'Daniel Bugl',
  contents: 'This post is stored in a MongoDB database using Mongoose.',
  tags: ['mongoose', 'mongodb'],
})
const createdPost = await post.save()
console.log('created:', createdPost)

// 2. Update it, so that updatedAt changes
await Post.findByIdAndUpdate(createdPost._id, {
  $set: { title: 'Hello again, Mongoose!' },
})

// 3. Read everything back
const posts = await Post.find()
console.log('all posts:', posts)

// 4. Validation: title is required, so this save is rejected
try {
  await new Post({ author: 'No Title' }).save()
} catch (err) {
  console.log('validation error:', err.message)
}

await mongoose.disconnect()
