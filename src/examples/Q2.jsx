import { useQuery } from '@tanstack/react-query'

const fetchStudents = () =>
  new Promise((resolve) => setTimeout(() => resolve(['Rahul', 'Anita']), 1500))

export function Q2() {
  const studentsQuery = useQuery({
    queryKey: ['students'],
    queryFn: fetchStudents,
  })

  if (studentsQuery.isLoading) return <p>Loading...</p>
  return <p>Students: {studentsQuery.data.join(', ')}</p>
}
