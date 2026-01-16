const fruits = ["ვაშლი", "მსხალი", "ატამი", "ბალი"];

for (let i of fruits) {
}

// ობიექტი
const person1 = {
  // key          value
  firstName: "Tornike",
  lastName: "kapanadze",
  age: 30,
  email: "test@itvet.ge",
  kids: ["theodor", "Anzor"],

  saySomething: function () {
    console.log(`hi i am ${this.firstName}`);
  },
};

person1;

console.log(person1.lastName);
console.log(person1["email"]);

// ახალი ცვლადის ჩამატება ობიექტში
person1.location = "Tbilisi";

person1;

person1.age = 40;
person1;

delete person1.email;
person1;

person1.saySomething();
console.log(person1.kids);

person2 = {
  firstName: "Daviti",
  lastName: "kalandadze",
  age: 24,
  email: "kalandadzedavid@itvet.ge",
  kids: false,
  saySomething: function () {
    console.log("My name is David");
  },
};

person2;
console.log(person2.email);
console.log(person2.age);
console.log(person2["firstName"]);
person2.age = 26;
person2;
delete person2.lastName;
person2;

person3 = {
  firstName: "nika",
  lastName: "doe",
  age: 16,
};

person4 = {
  firstName: "giga",
  lastName: "dadiani",
  age: 19,
};

person5 = {
  firstName: "masha",
  lastName: "medvedi",
  age: 3,
};

let persons = [person3, person4, person5];

persons;

for (let people of persons) {
  console.log(people);
}

for (let people of persons) {
  console.log(people.firstName);
}

function averageAge(array) {
  let sum = 0;

  for (i = 0; i < array.length; i++) {
    sum = sum + array[i].age;
  }

  return Math.round(sum / array.length);
}

console.log(averageAge(persons));
