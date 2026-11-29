import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

const server = ['Rahul'] // pretend this array is the database
const getNames = async () => [...server]
const addName = async (name) => server.push(name)

export function Q5() {
  const [invalidate, setInvalidate] = useState(true)
  const queryClient = useQueryClient()
  const namesQuery = useQuery({ queryKey: ['names'], queryFn: getNames })
  const addMutation = useMutation({
    mutationFn: () => addName(`Student ${server.length + 1}`),
    onSuccess: () => invalidate && queryClient.invalidateQueries({ queryKey: ['names'] }),
  })

  return (
    <div>
      <label>
        <input type='checkbox' checked={invalidate}
          onChange={(e) => setInvalidate(e.target.checked)} /> invalidate after adding
      </label>
      <p><button onClick={() => addMutation.mutate()}>Add student</button></p>
      <p>Server has {server.length}; screen shows {namesQuery.data?.join(', ')}</p>
    </div>
  )
}
