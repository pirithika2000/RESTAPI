
const mongoose = require('mongoose');

// =====================================
// 1. PERSON SCHEMA
// =====================================

const PersonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    gender: String,
    salary: Number
});

// MongoDB collection: personCollection

const Person = mongoose.model(
    'modelname',
    PersonSchema,
    'personCollection'
);


// =====================================
// 2. INSERT ONE DOCUMENT
// =====================================

async function insertOne(name, age, gender, salary) {

    const doc1 = new Person({
        name: name,
        age: age,
        gender: gender,
        salary: salary
    });

    const savedDoc = await doc1.save();

    console.log('One document inserted');

    return savedDoc;
}


// =====================================
// 3. INSERT MANY DOCUMENTS
// =====================================

async function insertMany(persons) {

    const result = await Person.insertMany(persons);

    console.log('Many documents inserted');
    console.log(result);

    return result;
}


// =====================================
// 4. FIND ALL DOCUMENTS
// =====================================

async function findAll() {

    console.log('Before query');

    const docs = await Person.find({})
        .sort({ salary: 1 })
        .select('name salary age')
        .limit(100);

    console.log('After query');
    console.log('Showing multiple documents');

    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary);
    });

    return docs;
}


// =====================================
// 5. FIND FEMALES OVER 30
// =====================================

async function findFemalesOver30() {

    const givenAge = 30;

    const docs = await Person.find({
        gender: 'Female',
        age: { $gte: givenAge }
    })
        .sort({ salary: 1 })
        .select('name salary age')
        .limit(10);

    console.log(`Females aged ${givenAge} or above:`);

    docs.forEach(doc => {
        console.log(doc.age, doc.name, doc.salary);
    });

    return docs;
}


// =====================================
// 6. COUNT ALL DOCUMENTS
// =====================================

async function countDocuments() {

    const count = await Person.countDocuments();

    console.log('Total Documents Count:', count);

    return count;
}


// =====================================
// 7. DELETE MANY DOCUMENTS
// =====================================

async function deleteManyPersons(filter) {

    const result = await Person.deleteMany(filter);

    console.log('Deleted documents:', result);

    return result;
}


// =====================================
// 8. UPDATE MANY DOCUMENTS
// =====================================

async function updateManyPersons(filter, update) {

    const result = await Person.updateMany(
        filter,
        { $set: update }
    );

    console.log('Update successful');
    console.log(result);

    return result;
}


// =====================================
// 9. EXPORT ALL FUNCTIONS
// =====================================

module.exports = {
    insertOne,
    insertMany,
    findAll,
    findFemalesOver30,
    countDocuments,
    deleteManyPersons,
    updateManyPersons
};
