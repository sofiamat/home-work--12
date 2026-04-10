//Завдання 5
// Напиши функцію getAllPropValues(arr, prop), яка отримує масив об'єктів і ім'я властивості. Повертає масив значень певної властивості prop з кожного об'єкта в масиві.

const phones = [
  { phone: "Iphone", price: 59900 },
  { phone: "Samsung", price: 37900 },
  { phone: "Huawei", price: 89900 },
];
//arr = масив, prop = властивості

//функцію getAllPropValues(arr, prop)
function getAllPropValues(arr, prop) {
  let result = [];
  for (const phone of arr) {
    if (prop in phone) {
      result.push(` ${phone[prop]}`);
    }
  }
  return result;
}
// функція повертає значень певної властивості prop з кожного об'єкта в масиві
console.log(
  `масив значень властивості phone`,
  getAllPropValues(phones, "phone"),
);
