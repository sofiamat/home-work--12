//Завдання 4
// Напиши функцію countTotalSalary(employees) приймаючу об'єкт зарплат. Функція рахує загальну суму зарплати працівників і повертає її. Кожне поле об'єкта, переданого в функцію, має вигляд "ім'я":"зарплата".

const employees = {
  Arthur: 4500,
  Sergiy: 7100,
  Sasha: 4550,
  Amalia: 5000,
};

// функція countTotalSalary(employees)
function countTotalSalary(employees) {
  let count = 0;
  for (const key in employees) {
    count += employees[key];
  }
  return count;
}
//функція повертає загальну суму зарплати працівників
console.log(`the total count of all employees`, countTotalSalary(employees));
