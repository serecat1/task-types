export type Person = {
    name: string;
    age: number;
    gender: 'male' | 'female';
};

export type Employee = Person & {
    company: string;
};

/*
Типизируйте функцию getPersons, возвращающую массив объектов со следующими свойствами:
name - строка
age - число
gender - 'male' или 'female'
*/
export function getPersons(): Person[];

/*
Типизируйте функцию personToString, возвращающую строку и принимающую объект одного из следующих форматов:
Пользователь:
name - строка
age - число
gender - 'male' или 'female'
Сотрудник
name - строка
age - число
gender - 'male' или 'female'
company- строка
*/
export function personToString(person: Person | Employee): string;
