import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'

let calls = 0
const fetchByDept = (dept) =>
  new Promise((resolve) => {
    calls++
    setTimeout(() => resolve(`${dept} list (server call #${calls})`), 1000)
  })

export function Q3() {
  const [dept, setDept] = useState('CSE')
  const query = useQuery({
    queryKey: ['students', dept],
    queryFn: () => fetchByDept(dept),
  })

  return (
    <div>
      <button onClick={() => setDept('CSE')}>CSE</button>
      <button onClick={() => setDept('ECE')}>ECE</button>
      <p>{query.isLoading ? 'Loading...' : query.data}</p>
      <p>{query.isFetching ? 'fetching...' : 'idle'}</p>
    </div>
  )
}
