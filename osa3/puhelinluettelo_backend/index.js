require('dotenv').config()
const express = require('express')
const app = express()
const Person = require('./models/person')
const morgan = require('morgan')

morgan.token('bodyInfo', function getContent(request) {
    const bodyInfo = JSON.stringify(request.body)
    return bodyInfo
})

app.use(express.static('dist'))
app.use(express.json())
app.use(morgan(':method :url :response-time :bodyInfo'))

/* let persons = [
    {
        id: "1",
        name: "Arto Hellas",
        number: "040-123456",
    },
    {
        id: "2",
        name: "Ada Lovelace",
        number: "39-44-5323523",
    },
    {
        id: "3",
        name: "Dan Abramov",
        number: "12-43-234345",
    },
    {
        id: "4",
        name: "Mary Poppendieck",
        number: "39-23-6423122",
    }
] */



app.get('/', (request, response) => {           //juuren get tapahtumankasittelija
    response.send('<h1>Hello World!</h1>')
})

/* app.get('/info', (request, response) => {
    const time = new Date()
    const numPeople = persons.length

    response.send('<p>Phonebook has info for ' + numPeople + ' people</p>' +
        time,
        console.log(time.toLocaleString('fi-FI'))
    )
}) */


app.get('/api/persons', (request, response) => {
    Person.find({}).then(persons => {
        response.json(persons)
    })
})

/* app.get('/api/persons/:id', (request, response) => {
    const id = request.params.id
    const person = persons.find(person => person.id === id)
    if (person) {
        response.json(person)
        console.log('person gotten')
    } else {
        response.status(404).end() //statuskoodi ja vastaus ilman dataa
    }
}) */



/* app.delete('/api/persons/:id', (request, response) => {
    const id = request.params.id
    console.log('deleting person no', id)
    persons = persons.filter(person => person.id !== id)

    response.status(204).end()
})
 */

/* const generateId = () => {
    const newID = (Math.random() * (9999999999 - 5) + 5)
    console.log('creating person no', newID)
    return (
        String(newID)
    )
} */

/* app.post('/api/persons', (request, response) => {
    const body = request.body

    if (!body.name) {
        return response.status(400).json({  //muista return, jos koodin suorittamisen keskeyttaminen tarkeaa
            error: 'name missing'
        })
    }

    if (!body.number) {
        return response.status(400).json({
            error: 'number missing'
        })
    }

    if (
        persons.some(person => person.name === body.name)
    ) {
        return response.status(400).json({
            error: 'name must be unique'
        })
    }

    const newPerson = {
        name: body.name,
        number: body.number,
        id: generateId(),
    }

    persons = persons.concat(newPerson)

    response.json(newPerson)
}) */

app.post('/api/persons', (request, response) => {
    const body = request.body

    if (!body.name) {
        return response.status(400).json({  //muista return, jos koodin suorittamisen keskeyttaminen tarkeaa
            error: 'name missing'
        })
    }

    if (!body.number) {
        return response.status(400).json({
            error: 'number missing'
        })
    }

    const person = new Person({
        name: body.name,
        number: body.number,
    })

    person.save().then(savedPerson => {
        response.json(savedPerson)
    })
})

const PORT = process.env.PORT //portin kuuntelu
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})