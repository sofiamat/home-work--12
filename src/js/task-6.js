// Завдання 6
// Напиши функцію calculateTotalPrice(allProdcuts, productName), яка отримує масив об'єктів та ім'я продукту (значення властивості name). Повертає загальну вартість продукту (ціна * кількість).

const phones = [
  { name: "Iphone", price: 59900, quantity: 2 },
  { name: "Samsung", price: 37900, quantity: 5 },
  { name: "Huawei", price: 89900, quantity: 3 },
];
//функцію calculateTotalPrice(allProdcuts, productName)
function calculateTotalPrice(allProducts, productName) {
  let result = 0;

  for (const phone of allProducts) {
    if (phone.name === productName) {
      result = phone.price * phone.quantity;
    }
  }
  return result;
}
// функція повертає загальну вартість продукту (ціна * кількість)
console.log(
  `загальна вартість проукту Iphone `,
  calculateTotalPrice(phones, "Iphone"),
);
