function Greeting({ name, dept }) {
  return <p>Hello {name} from {dept}!</p>
}

export function R2() {
  return (
    <div>
      <Greeting name='Rahul' dept='CSE' />
      <Greeting name='Anita' dept='ECE' />
    </div>
  )
}
