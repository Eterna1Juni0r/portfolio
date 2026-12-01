export interface Step { title: string; description: string }
export const workflow: Step[] = [
  { title: 'Обсуждение задачи', description: 'Уточняем цели, объём работ и важные ограничения.' },
  { title: 'Оценка', description: 'Фиксируем состав работ, сроки и формат взаимодействия.' },
  { title: 'Разработка', description: 'Реализую интерфейс и необходимую функциональность.' },
  { title: 'Тестирование', description: 'Проверяю поведение, адаптивность и основные сценарии.' },
  { title: 'Сдача проекта', description: 'Передаю результат и согласованные материалы.' }
]
