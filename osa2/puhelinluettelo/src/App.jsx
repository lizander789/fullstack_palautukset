import { useState, useEffect } from 'react'
import numberService from './services/numbers'
import './index.css'
import Notification from './Notification'
import Notification2 from './Notification2'

const ShowPhonebook = (props) => {

  const filterResults = props.filter == ""
    ? props.persons
    : props.persons.filter((person) => person.name.toLowerCase().includes(props.filter.toLowerCase()))

  const confirmDelete = (person) => {
    if (window.confirm("Delete " + person.name + '?')) {
      console.log('delete', person.id)
      numberService
        .deletePerson(person.id)
        .then(() => {
          props.setPersons([...props.persons].filter((p) => p.id !== person.id))
          props.setErrorMessage(
            `Deleted ${person.name}`
          )
          setTimeout(() => {
            props.setErrorMessage(null)
          }, 5000)
        })
    } else {
      console.log('dont')
    }
  }

  return (
    <ul>
      {filterResults.map(person =>
        <li key={person.id}>{person.name} {person.number}
          <button onClick={() =>
            confirmDelete(person)}>
            delete</button>
        </li>
      )}
    </ul>
  )
}

const FilterNames = (props) => {

  const handleFilterChange = (event) => {
    console.log("filter: " + event.target.value)
    props.setNewFilter(event.target.value)
  }

  return (<div>
    filter shown with <input value={props.newFilter}
      onChange={handleFilterChange} />
  </div>)
}

const AddContact = (props) => {
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const handleNameChange = (event) => {
    console.log("name: " + event.target.value)
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    console.log("number: " + event.target.value)
    setNewNumber(event.target.value)
  }

  const addPerson = (event) => {
    event.preventDefault()
    const personObject = {
      name: newName,
      number: newNumber
    }
    if (props.persons.map((p) => p.name).includes(personObject.name)) {
      //alert(`${newName} is already added to phonebook`)
      if (window.confirm(newName + ' is already added to phonebook, replace the old number with a new one?')) {
        numberService
          .update(props.persons.find((p) => p.name === newName).id, personObject)
          .then(updatedPerson => {
            props.setPersons(props.persons.map((p) => p.id !== updatedPerson.id ? p : updatedPerson))

            props.setErrorMessage(
              `Updated ${updatedPerson.name}`
            )
            setTimeout(() => {
              props.setErrorMessage(null)
            }, 5000)
          })
          .catch(error => {
            props.setError2Message(
              `Information of ${newName} has already been removed from the server`
            )
            setTimeout(() => {
              props.setError2Message(null)
            }, 5000)
          })
      } else {
        console.log('dont')
      }

    }

    else
      numberService
        .create(personObject)
        .then(returnedPeople => {
          props.setPersons(props.persons.concat(returnedPeople))
          setNewName('')
          setNewNumber('')
          props.setErrorMessage(
            `Added ${personObject.name}`
          )
          setTimeout(() => {
            props.setErrorMessage(null)
          }, 5000)
        })
        .catch(error => {
          console.log(error)
          props.setError2Message(
            error.response.data.error
          )
          setTimeout(() => {
            props.setError2Message(null)
          }, 5000)
        })
  }

  return (
    <form onSubmit={addPerson}>
      <div>
        name: <input value={newName}
          onChange={handleNameChange} />
      </div>
      <div>
        number: <input value={newNumber}
          onChange={handleNumberChange} />
      </div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  )
}

const App = () => {
  const [persons, setPersons] = useState([])
  const [errorMessage, setErrorMessage] = useState(null)
  const [error2Message, setError2Message] = useState(null)

  useEffect(() => {
    console.log('first numbers')
    numberService
      .getAll()
      .then(initialPeople => {
        setPersons(initialPeople)
      })
  }, [])
  console.log('render', persons.length, 'persons')


  const [newFilter, setNewFilter] = useState('')

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={errorMessage} />
      <Notification2 message={error2Message} />
      <FilterNames newFilter={newFilter} setNewFilter={setNewFilter} />
      <h2>Add a new contact</h2>
      <AddContact persons={persons} setPersons={setPersons} setErrorMessage={setErrorMessage} setError2Message={setError2Message} />
      <h2>Numbers</h2>
      <ShowPhonebook persons={persons} setPersons={setPersons} filter={newFilter} setErrorMessage={setErrorMessage} setError2Message={setError2Message} />
    </div>

  )

}

export default App