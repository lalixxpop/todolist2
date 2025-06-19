function generateID() {
  return 'task-' + Math.random().toString(36).substr(2, 9); // Генерация уникального идентификатора
}