import { useMutation } from '@tanstack/react-query'

const saveStudent = (name) =>
  new Promise((resolve) => setTimeout(() => resolve({ id: 1, name }), 1500))

export function Q4() {
  const mutation = useMutation({ mutationFn: () => saveStudent('Rahul') })

  return (
    <div>
      <button onClick={() => mutation.mutate()} disabled={mutation.isPending}>
        {mutation.isPending ? 'Saving...' : 'Save'}
      </button>
      {mutation.isSuccess && <p>Saved with id {mutation.data.id}</p>}
    </div>
  )
}
