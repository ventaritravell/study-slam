import type { Question, Task, Text } from './types';

/** Fractions and percentages. Every answer is worked out again in tests/quiz.test.ts. */

const both = (en: string, es = en): Text => ({ en, es });
/** Numbers read the same in both languages, except that Spanish writes decimals with a comma. */
const numbers = (...list: string[]) => list.map((n) => both(n, n.replace('.', ',')));
const euros = (...list: number[]) => list.map((n) => both(`€${n}`, `${n} €`));
const pick = (en: string, es: string, answers: Text[]): Task => ({ kind: 'pick', text: both(en, es), answers });
const sort = (...order: string[]): Task => ({
  kind: 'sort',
  text: both('Put these in order, smallest first', 'Ordénalos, primero el más pequeño'),
  answers: numbers(...order),
});
const of = (part: string, whole: number, ...answers: string[]) =>
  pick(`What is ${part} of ${whole}?`, `¿Cuánto es ${part} de ${whole}?`, numbers(...answers));
const equal = (fraction: string, ...answers: string[]) =>
  pick(`Which fraction is equal to ${fraction}?`, `¿Qué fracción es igual a ${fraction}?`, numbers(...answers));
const sum = (what: string, ...answers: string[]) =>
  pick(`What is ${what}?`, `¿Cuánto es ${what}?`, numbers(...answers));
const as = (what: string, form: 'percentage' | 'fraction', ...answers: string[]) =>
  pick(
    `What is ${what} as a ${form}?`,
    `¿Cuánto es ${what.replace('.', ',')} en ${form === 'percentage' ? 'porcentaje' : 'fracción'}?`,
    numbers(...answers),
  );

const question = (id: string, main: Task, en: string, es: string, next: Task): Question => ({
  id, ...main, why: both(en, es), next,
});

export const MATHS: Question[] = [
  question('half-of', of('50%', 80, '40', '45', '30', '4'),
    '50% means half, and half of 80 is 40.', '50% es la mitad, y la mitad de 80 es 40.',
    of('50%', 120, '60', '50', '70', '12')),
  question('tenth-of', of('10%', 350, '35', '3.5', '30', '50'),
    'To find 10%, divide by 10: 350 ÷ 10 = 35.', 'Para hallar el 10%, divide entre 10: 350 ÷ 10 = 35.',
    of('10%', 90, '9', '0.9', '19', '10')),
  question('quarter-of', of('25%', 200, '50', '25', '75', '40'),
    '25% is a quarter: 200 ÷ 4 = 50.', '25% es un cuarto: 200 ÷ 4 = 50.',
    of('25%', 60, '15', '25', '20', '12')),
  question('equal-half', equal('1/2', '4/8', '2/6', '3/5', '5/8'),
    '4 is half of 8, so 4/8 is the same as 1/2.', '4 es la mitad de 8, así que 4/8 es lo mismo que 1/2.',
    equal('1/3', '3/9', '3/6', '2/3', '4/9')),
  question('add-same', sum('1/4 + 1/4', '1/2', '2/8', '1/8', '3/4'),
    'Add the top numbers and keep the bottom: 2/4, which is 1/2.',
    'Suma los de arriba y deja el de abajo: 2/4, que es 1/2.',
    sum('1/6 + 1/6', '1/3', '2/12', '1/12', '1/2')),
  question('to-percent', as('3/5', 'percentage', '60%', '35%', '53%', '65%'),
    '1/5 is 20%, so 3/5 is three times that: 60%.', '1/5 es 20%, así que 3/5 es el triple: 60%.',
    as('4/5', 'percentage', '80%', '45%', '54%', '75%')),
  question('add-different', sum('1/3 + 1/6', '1/2', '2/9', '1/9', '2/3'),
    '1/3 is the same as 2/6. Then 2/6 + 1/6 = 3/6, which is 1/2.',
    '1/3 es lo mismo que 2/6. Entonces 2/6 + 1/6 = 3/6, que es 1/2.',
    sum('1/2 + 1/4', '3/4', '2/6', '1/6', '1/8')),
  question('discount',
    pick('A game costs €40. It is now 25% off. What do you pay?', 'Un juego cuesta 40 €. Ahora tiene un 25% de descuento. ¿Cuánto pagas?', euros(30, 15, 35, 10)),
    '25% of 40 is 10, and 40 − 10 = 30.', 'El 25% de 40 es 10, y 40 − 10 = 30.',
    pick('A jacket costs €60. It is now 10% off. What do you pay?', 'Una chaqueta cuesta 60 €. Ahora tiene un 10% de descuento. ¿Cuánto pagas?', euros(54, 50, 6, 59))),
  question('to-fraction', as('0.75', 'fraction', '3/4', '7/5', '1/75', '2/3'),
    '0.75 is 75 out of 100, and that is 3 out of every 4.', '0,75 son 75 de cada 100, y eso es 3 de cada 4.',
    as('0.2', 'fraction', '1/5', '1/2', '2/5', '1/20')),
  question('fraction-of', of('2/3', 12, '8', '4', '6', '9'),
    'One third of 12 is 4, so two thirds are 8.', 'Un tercio de 12 es 4, así que dos tercios son 8.',
    of('3/4', 20, '15', '5', '12', '10')),
  question('multiply', sum('1/2 × 1/3', '1/6', '2/5', '1/5', '5/6'),
    'Multiply the tops and then the bottoms: 1 × 1 = 1 and 2 × 3 = 6.',
    'Multiplica los de arriba y luego los de abajo: 1 × 1 = 1 y 2 × 3 = 6.',
    sum('1/2 × 1/4', '1/8', '1/6', '2/6', '3/4')),
  question('out-of',
    pick('12 out of 20 students walk to school. What percentage is that?', '12 de cada 20 estudiantes van a pie al colegio. ¿Qué porcentaje es?', numbers('60%', '12%', '40%', '32%')),
    '12 out of 20 is the same as 60 out of 100: 60%.', '12 de 20 es lo mismo que 60 de 100: 60%.',
    pick('9 out of 10 friends like music. What percentage is that?', 'A 9 de cada 10 amigos les gusta la música. ¿Qué porcentaje es?', numbers('90%', '9%', '19%', '10%'))),
  question('sort-ones', sort('1/8', '1/5', '1/3', '1/2'),
    'When the top is 1, a bigger bottom number means smaller pieces.',
    'Si arriba hay un 1, cuanto mayor es el de abajo, más pequeños son los trozos.',
    sort('1/10', '1/6', '1/4')),
  question('sort-mixed', sort('10%', '1/4', '0.5', '3/4'),
    'As percentages they are 10%, 25%, 50% and 75%.', 'En porcentaje son 10%, 25%, 50% y 75%.',
    sort('1/10', '20%', '0.5')),
  question('sort-decimals', sort('0.07', '0.4', '0.65', '0.7'),
    'Compare the first number after the point: 0, 4, 6 and 7.',
    'Compara la primera cifra después de la coma: 0, 4, 6 y 7.',
    sort('0.09', '0.25', '0.3')),
  question('sort-fractions', sort('3/10', '2/5', '1/2', '4/5'),
    'Out of 100 they are 30, 40, 50 and 80.', 'De cada 100 son 30, 40, 50 y 80.',
    sort('1/5', '3/10', '1/2')),
];
