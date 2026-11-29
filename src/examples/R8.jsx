import { useState } from 'react'

export function R8() {
  const [name, setName] = useState('')

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <p>Hello, {name} ({name.length} characters)</p>
      <input type='submit' value='Save' disabled={!name} />
    </form>
  )
}
