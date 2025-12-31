import './index.css'

const Counter = props => {
  const {word} = props

  return (
    <li className="counter-item">
      <p className="counter">
        {word}: {word.length}
      </p>
    </li>
  )
}

export default Counter
