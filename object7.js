const person = {
  name: "Tony",
  age: 22,
  occupation: "Student",
  city: "bhubaneswar"
};
const newperson ={
  degree:"btech"
}
console.log(newperson);

person.age =21;
person.city ="Bangalore"
person.country ="india"
console.log(person); 


const result = {
  name: person.name,
  age: person.age,
  city: person.city,
  country: person.country
};

console.log(result);