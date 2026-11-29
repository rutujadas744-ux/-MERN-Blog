import PropTypes from 'prop-types'

function StudentCard({ name, cgpa }) {
  return <p>{name}: {cgpa}</p>
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  cgpa: PropTypes.number,
}

export function R3() {
  return <StudentCard cgpa='nine' />
}
