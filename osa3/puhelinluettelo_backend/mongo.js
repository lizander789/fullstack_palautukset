const mongoose = require('mongoose')

if (process.argv.length < 3) {
    console.log('give password as argument')
    process.exit(1)
}


const password = process.argv[2]

const url = `mongodb+srv://fso3cjne:${password}@fullstack.o9jakxo.mongodb.net/puhelinluettelo`

mongoose.set('strictQuery', false)
mongoose.connect(url, { family: 4 })

const personSchema = new mongoose.Schema({ //miten talletetaan
    name: String,
    number: String,
})

const Person = mongoose.model('Person', personSchema) //konstruktorifunktio: yksikkomuodon nimi, skeema

const person = new Person({
    name: process.argv[3],
    number: process.argv[4]
})

if (process.argv.length === 3) {
    console.log('phonebook:')
    Person.find({})
        .then(result => {
            result.forEach(person => {  // result on tallennuksen takaisinkutsu
                console.log(person.name, person.number)
            })
            mongoose.connection.close()
        })
}

/* Note.find({ important: true }).then(result => {      //talla saisi tarkeat
    // ...
}) */

if (process.argv.length === 5) {
    person.save().then(result => {  //tallentaminen + then tapahtumankasittelija
        console.log('added', person.name, 'number', person.number, 'to phonebook')
        mongoose.connection.close() // muista sulkea yhteys!
    })
}
