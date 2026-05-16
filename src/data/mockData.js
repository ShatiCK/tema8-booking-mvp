import { DoorOpen, Laptop, MonitorUp, PackageCheck, Video } from 'lucide-react';

export const resources = [
  {
    id: 'cab-101',
    name: 'Кабинет 101',
    type: 'Кабинет',
    location: 'Корпус A, 1 этаж',
    capacity: 4,
    equipment: ['Доска', 'Монитор'],
    accent: '#1c7c54',
    icon: DoorOpen,
  },
  {
    id: 'room-204',
    name: 'Переговорная 204',
    type: 'Комната',
    location: 'Корпус B, 2 этаж',
    capacity: 10,
    equipment: ['Проектор', 'Видеосвязь'],
    accent: '#2563eb',
    icon: Video,
  },
  {
    id: 'lab-audio',
    name: 'Аудио лаборатория',
    type: 'Комната',
    location: 'Медиацентр',
    capacity: 6,
    equipment: ['Микрофоны', 'Звуковая карта'],
    accent: '#b45309',
    icon: MonitorUp,
  },
  {
    id: 'notebook-set',
    name: 'Комплект ноутбуков',
    type: 'Оборудование',
    location: 'Ресурсный центр',
    capacity: 8,
    equipment: ['8 ноутбуков', 'Зарядная станция'],
    accent: '#7c3aed',
    icon: Laptop,
  },
  {
    id: 'projector',
    name: 'Мобильный проектор',
    type: 'Оборудование',
    location: 'Кабинет выдачи',
    capacity: 1,
    equipment: ['HDMI', 'Пульт', 'Экран'],
    accent: '#dc2626',
    icon: PackageCheck,
  },
];

export const days = [
  { key: 'mon', label: 'Пн', date: '20.04' },
  { key: 'tue', label: 'Вт', date: '21.04' },
  { key: 'wed', label: 'Ср', date: '22.04' },
  { key: 'thu', label: 'Чт', date: '23.04' },
  { key: 'fri', label: 'Пт', date: '24.04' },
];

export const times = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30'];

export const initialBookings = [
  {
    id: 'b-1',
    resourceId: 'room-204',
    day: 'mon',
    time: '10:30',
    title: 'Проектная встреча',
    owner: 'Анна Смирнова',
  },
  {
    id: 'b-2',
    resourceId: 'room-204',
    day: 'wed',
    time: '13:30',
    title: 'Защита макета',
    owner: 'Иван Петров',
  },
  {
    id: 'b-3',
    resourceId: 'cab-101',
    day: 'tue',
    time: '09:00',
    title: 'Консультация',
    owner: 'Мария Волкова',
  },
  {
    id: 'b-4',
    resourceId: 'notebook-set',
    day: 'fri',
    time: '12:00',
    title: 'Практикум',
    owner: 'Дмитрий Орлов',
  },
  {
    id: 'b-5',
    resourceId: 'projector',
    day: 'thu',
    time: '15:00',
    title: 'Лекция',
    owner: 'Елена Ким',
  },
];

export const typeOptions = ['Все', 'Кабинет', 'Комната', 'Оборудование'];
