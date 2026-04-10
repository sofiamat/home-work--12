// Завдання 3
// Напиши функцію findBestEmployee(employees), яка приймає об'єкт співробітників і повертає ім'я найпродуктивнішого (який виконав більше всіх задач). Співробітники і кількість виконаних завдань містяться як властивості об'єкта в форматі "ім'я":"кількість задач".

const employees = {
  Arthur: 9,
  Sergiy: 8,
  Sasha: 12,
  Amalia: 2,
};

// функція findBestEmployee(employees)
function findBestEmployee(employees) {
  let number = 0;
  let name = "";
  for (const key in employees) {
    if (employees[key] > number) {
      number = employees[key];
      name = key;
    }
  }
  return name;
}
//функція повертає кількість виконаних завдань містяться як властивості об'єкта в форматі "ім'я":"кількість задач
console.log(findBestEmployee(employees));
