function Post({ title, author, likes }) {
  return (
    <article>
      <h3>{title}</h3>
      {author && <em>Written by {author}</em>}
      <p>{likes && <span>{likes} likes</span>}</p>
    </article>
  )
}

export function R4() {
  return (
    <div>
      <Post title='With author' author='Alok' likes={5} />
      <Post title='Without author' likes={0} />
    </div>
  )
}
