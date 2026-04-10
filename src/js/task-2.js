//Завдання 2
// Напиши функцію countProps(obj), яка рахує кількість властивостей в об'єкті. Функція повертає число — кількість властивостей.

const ball = {
  type: "volley",
  color: "white",
  form: "round",
  year: 1896,
  weight: 270,
  author: "William George Morgan",
};

// функція countProps(obj)
function countProps(obj) {
  const total = Object.keys(obj).length;
  return total;
}
// Функція повертає число — кількість властивостей.
console.log(countProps(ball));
