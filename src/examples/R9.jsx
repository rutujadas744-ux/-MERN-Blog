import { useState } from 'react'

const students = [
  { roll: 1, name: 'Rahul', dept: 'CSE' },
  { roll: 2, name: 'Anita', dept: 'CSE' },
  { roll: 3, name: 'Kiran', dept: 'ECE' },
]

function DeptFilter({ value, onChange }) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} />
}

export function R9() {
  const [dept, setDept] = useState('')
  const shown = students.filter((s) => s.dept.startsWith(dept))

  return (
    <div>
      Department: <DeptFilter value={dept} onChange={(v) => setDept(v)} />
      <ul>
        {shown.map((s) => <li key={s.roll}>{s.name}</li>)}
      </ul>
    </div>
  )
}
