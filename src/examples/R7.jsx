import { useState } from 'react'

export function R7() {
  let plain = 0
  const [count, setCount] = useState(0)

  return (
    <div>
      <button onClick={() => { plain = plain + 1 }}>plain: {plain}</button>
      <button onClick={() => setCount(count + 1)}>state: {count}</button>
    </div>
  )
}
