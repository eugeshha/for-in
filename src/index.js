/**
 * Сортирует свойства объекта по заданному порядку
 * @param {Object} obj - объект для сортировки
 * @param {Array} order - массив с порядком сортировки свойств
 * @returns {Array} - массив объектов с ключами key и value, отсортированный по заданному порядку
 */
export function orderByProps(obj, order) {
  const result = [];
  const usedKeys = new Set();

  // Сначала добавляем свойства в порядке, указанном в массиве order
  for (const key of order) {
    if (key in obj) {
      result.push({ key, value: obj[key] });
      usedKeys.add(key);
    }
  }

  // Затем добавляем остальные свойства в алфавитном порядке
  const remainingKeys = [];
  for (const key in obj) {
    if (!usedKeys.has(key)) {
      remainingKeys.push(key);
    }
  }

  // Сортируем оставшиеся ключи по алфавиту
  remainingKeys.sort();

  // Добавляем отсортированные ключи в результат
  for (const key of remainingKeys) {
    result.push({ key, value: obj[key] });
  }

  return result;
}

// Демонстрация работы функции
console.log('for...in Demo');

const obj = { name: 'мечник', health: 10, level: 2, attack: 80, defence: 40 };
const order = ['name', 'level'];

const result = orderByProps(obj, order);
console.log('Original object:', obj);
console.log('Order array:', order);
console.log('Sorted result:', result);
