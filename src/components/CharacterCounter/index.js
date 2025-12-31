import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import Counter from '../Counter'

import './index.css'

class CharacterCounter extends Component {
  state = {wordList: [], inputValue: ''}

  changeInputValue = event => {
    this.setState({inputValue: event.target.value})
  }

  addWord = event => {
    event.preventDefault()
    const {inputValue} = this.state
    this.setState(prevState => ({
      wordList: [...prevState.wordList, {id: uuidv4(), word: inputValue}],
      inputValue: '',
    }))
  }

  render() {
    const {wordList, inputValue} = this.state
    return (
      <div className="app-container">
        <div className="responsive-container">
          <div className="counter-container">
            <div className="heading-container">
              <h2 className="counter-container-heading">
                Count the characters like a Boss...
              </h2>
            </div>
            {wordList.length === 0 ? (
              <div className="no-user-input-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/no-user-inputs-img.png"
                  alt="no user inputs"
                  className="no-user-inputs-img"
                />
              </div>
            ) : (
              <div className="character-container">
                <ul className="character-container">
                  {wordList.map(eachWord => (
                    <Counter key={eachWord.id} word={eachWord.word} />
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="input-container">
            <h1 className="heading">Character Counter</h1>
            <form className="input-btn-container" onSubmit={this.addWord}>
              <input
                type="text"
                className="input-el"
                placeholder="Enter the Characters here"
                value={inputValue}
                onChange={this.changeInputValue}
              />
              <button className="add-btn">Add</button>
            </form>
          </div>
        </div>
      </div>
    )
  }
}

export default CharacterCounter
