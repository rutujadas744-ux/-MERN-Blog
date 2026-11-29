import { Fragment } from 'react'

function Post({ title, author }) {
  return <p><strong>{title}</strong> by {author}</p>
}

const posts = [
  { _id: 'a1', title: 'Hooks', author: 'Alok' },
  { _id: 'b2', title: 'Express', author: 'Anita' },
]

export function R6() {
  return (
    <div>
      {posts.map((post) => (
        <Fragment key={post._id}>
          <Post {...post} />
          <hr />
        </Fragment>
      ))}
    </div>
  )
}
