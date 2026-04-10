// Завдання 1
// Напиши скрипт, який, для об'єкта user, послідовно:

// додає поле mood зі значенням 'happy'
// замінює значення hobby на 'skydiving'
// замінює значення premium на false
// виводить вміст об'єкта user в форматі ключ:значення використовуючи Object.keys() і for...of

let user = {
  name: "sofii",
  gender: "girl",
  hobby: "volleyball",
  premium: true,
};

// додає поле mood зі значенням 'happy'
user.mood = "happy";

// замінює значення hobby на 'skydiving'
user.hobby = "skydiving";

// замінює значення premium на false
user.premium = false;

// виводить вміст об'єкта user в форматі ключ:значення використовуючи Object.keys() і for...of
for (const key of Object.keys(user)) {
  console.log(`${key}:${user[key]}`);
}
