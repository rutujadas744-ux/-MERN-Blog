import { useState, useEffect } from 'react'

// 1. Functions that talk to the server (same as the TanStack version)
const API = 'https://jsonplaceholder.typicode.com'

async function getPosts(userId) {
  const res = await fetch(`${API}/posts?userId=${userId}`)
  if (!res.ok) throw new Error('Could not load posts')
  return res.json()
}

async function createPost(post) {
  const res = await fetch(`${API}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(post),
  })
  if (!res.ok) throw new Error('Could not save post')
  return res.json()
}

// 2. The component
function Posts() {
  const [userId, setUserId] = useState(1)
  const [title, setTitle] = useState('')

  // Read state: everything useQuery gave us, managed by hand
  const [posts, setPosts] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isFetching, setIsFetching] = useState(false)
  const [error, setError] = useState(null)
  const [reloadCount, setReloadCount] = useState(0) // bump to refetch

  // Write state: everything useMutation gave us, managed by hand
  const [isSaving, setIsSaving] = useState(false)
  const [savedPost, setSavedPost] = useState(null)
  const [saveError, setSaveError] = useState(null)

  // Read: runs when userId changes, or when reloadCount is bumped
  useEffect(() => {
    let ignore = false // protects against out-of-order responses

    setIsFetching(true)
    setError(null)

    getPosts(userId)
      .then((data) => {
        if (!ignore) setPosts(data)
      })
      .catch((err) => {
        if (!ignore) setError(err)
      })
      .finally(() => {
        if (!ignore) {
          setIsFetching(false)
          setIsLoading(false)
        }
      })

    return () => {
      ignore = true // cleanup: discard the result of a stale request
    }
  }, [userId, reloadCount])

  // Switching user: no cache, so we start from scratch every time
  function changeUser(id) {
    if (id === userId) return
    setPosts(null)
    setIsLoading(true)
    setUserId(id)
  }

  // Write: runs only when the button is clicked
  async function handleAddPost() {
    setIsSaving(true)
    setSaveError(null)
    setSavedPost(null)
    try {
      const newPost = await createPost({ title, userId })
      setSavedPost(newPost)
      setTitle('')
      setReloadCount((c) => c + 1) // manual "invalidateQueries"
    } catch (err) {
      setSaveError(err)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div>
      <button onClick={() => changeUser(1)}>User 1</button>
      <button onClick={() => changeUser(2)}>User 2</button>
      {isFetching && <span> fetching...</span>}

      <p>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder='New post title'
        />
        <button onClick={handleAddPost} disabled={!title || isSaving}>
          {isSaving ? 'Saving...' : 'Add post'}
        </button>
      </p>
      {savedPost && <p>Saved! The server gave it id {savedPost.id}.</p>}
      {saveError && <p>Error: {saveError.message}</p>}

      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {posts && !error && (
        <ol>
          {posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ol>
      )}
    </div>
  )
}

// 3. Setup: no provider needed
export default function App() {
  return (
    <div>
      <h2>Posts</h2>
      <Posts />
    </div>
  )
}
