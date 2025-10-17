var person = {
    age: 0,
}

function celebrateBirthday(person){
    person.age++;
    return person.age;
}

document.getElementById('result').innerHTML = celebrateBirthday(person);
