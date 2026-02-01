// 1 Задание: Написать функцию которая принимает один параметр и возвращает строку приветствия.
const sayHello = (name:string) => `${name}`

sayHello('Hello ali')

// 2 Задание: Написать функцию которая принимает два параметра и возвращает их сумму.
const addNumbers = (num1: number, num2: number) => num1 + num2

addNumbers(5, 5)

// 3 Задание:
type Person = {
  firstName: string
  lastName: string
  age: number
}

const getFullName = (person: Person): string => `${person.firstName} ${person.lastName}`

// 4 Задание:
type Point = {
  x: number
  y: number
}

const getDistance = (a: Point, b: Point): number => {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

// 5 Задание:
const filterByType = (name: string, skills: Array<string>) => {
    
}