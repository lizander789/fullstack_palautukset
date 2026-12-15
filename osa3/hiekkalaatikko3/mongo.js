const mongoose = require('mongoose')

if (process.argv.length < 3) {
    console.log('give password as argument')
    process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://fso3cjne:${password}@fullstack.o9jakxo.mongodb.net/notesApp`

mongoose.set('strictQuery', false)
mongoose.connect(url, { family: 4 })

const noteSchema = new mongoose.Schema({ //miten talletetaan
    content: String,
    important: Boolean,
})

const Note = mongoose.model('Note', noteSchema) //konstruktorifunktio: yksikkomuodon nimi, skeema

const note = new Note({
    content: 'HTML is easy',
    important: true,
})

/* Note.find({}).then(result => {
    result.forEach(note => {  // result on tallennuksen takaisinkutsu
        console.log(note)
    })
    mongoose.connection.close()
}) */

/* Note.find({ important: true }).then(result => {      //talla saisi tarkeat
    // ...
}) */

note.save().then(result => {  //tallentaminen + then tapahtumankasittelija
    console.log('note saved!')
    mongoose.connection.close() // muista sulkea yhteys!
})

