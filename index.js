var person = {
    age: 0
}

function celebrateBirthday(person){
    person.age++;
    return person;
}

document.getElementById('result').innerHTML = celebrateBirthday(person);
