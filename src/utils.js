// function generateID() {
//   return 'task-' + Math.random().toString(36).substr(2, 9); // Генерация уникального идентификатора
// }
export function generateID() {
  
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).slice(2, 9);
  return `task-${timestamp}-${randomPart}`;
}