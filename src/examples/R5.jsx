const students = [
  { roll: 1, name: 'Rahul' },
  { roll: 2, name: 'Anita' },
  { roll: 3, name: 'Kiran' },
]

export function R5() {
  return (
    <ul>
      {students.map((s) => (
        <li key={s.roll}>{s.name}</li>
      ))}
    </ul>
  )
}
