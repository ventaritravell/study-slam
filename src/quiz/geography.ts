import type { Answer, Question, Task, Text } from './types';

/** Flags, countries, capitals and the map. Every answer is checked against a table of facts in tests/geography.test.ts. */

const both = (en: string, es = en): Text => ({ en, es });
const COUNTRIES = {
  ar: both('Argentina'), at: both('Austria'), au: both('Australia'), be: both('Belgium', 'Bélgica'), br: both('Brazil', 'Brasil'),
  bt: both('Bhutan', 'Bután'), ca: both('Canada', 'Canadá'), ch: both('Switzerland', 'Suiza'), cn: both('China'),
  de: both('Germany', 'Alemania'), dk: both('Denmark', 'Dinamarca'), eg: both('Egypt', 'Egipto'), es: both('Spain', 'España'),
  fi: both('Finland', 'Finlandia'), fr: both('France', 'Francia'), gb: both('United Kingdom', 'Reino Unido'), gh: both('Ghana'),
  gr: both('Greece', 'Grecia'), hu: both('Hungary', 'Hungría'), ie: both('Ireland', 'Irlanda'), in: both('India'),
  is: both('Iceland', 'Islandia'), it: both('Italy', 'Italia'), jm: both('Jamaica'), jp: both('Japan', 'Japón'), ke: both('Kenya', 'Kenia'),
  kr: both('South Korea', 'Corea del Sur'), lb: both('Lebanon', 'Líbano'), ma: both('Morocco', 'Marruecos'), mt: both('Malta'),
  mx: both('Mexico', 'México'), nl: both('Netherlands', 'Países Bajos'), no: both('Norway', 'Noruega'), np: both('Nepal'),
  nz: both('New Zealand', 'Nueva Zelanda'), pe: both('Peru', 'Perú'), pl: both('Poland', 'Polonia'), pt: both('Portugal'),
  ru: both('Russia', 'Rusia'), se: both('Sweden', 'Suecia'), th: both('Thailand', 'Tailandia'), tr: both('Turkey', 'Turquía'),
  us: both('United States', 'Estados Unidos'), uy: both('Uruguay'), vn: both('Vietnam'), za: both('South Africa', 'Sudáfrica'),
  sd: both('Sudan', 'Sudán'), et: both('Ethiopia', 'Etiopía'), ly: both('Libya', 'Libia'), co: both('Colombia'),
} satisfies Record<string, Text>;
type Code = keyof typeof COUNTRIES;

const pick = (en: string, es: string, answers: Answer[]): Task => ({ kind: 'pick', text: both(en, es), answers });
const sort = (en: string, es: string, answers: Answer[]): Task => ({ kind: 'sort', text: both(en, es), answers });
const names = (...codes: Code[]) => codes.map((code) => COUNTRIES[code]);
const words = (...list: (string | [en: string, es: string])[]) => list.map((w) => (typeof w === 'string' ? both(w) : both(...w)));
/** Shows a flag. The first country is the right one. */
const whose = (...codes: Code[]): Task => ({ ...pick('Which country has this flag?', '¿De qué país es esta bandera?', names(...codes)), flag: codes[0] });
/** Shows four flags. The first one is the right one. */
const flagOf = (...codes: Code[]) =>
  pick(`Which is the flag of ${THE[codes[0]] ?? COUNTRIES[codes[0]].en}?`, `¿Cuál es la bandera de ${COUNTRIES[codes[0]].es}?`,
    codes.map((code) => ({ ...COUNTRIES[code], flag: code })));
const capital = (code: Code, ...cities: Parameters<typeof words>) =>
  pick(`What is the capital of ${THE[code] ?? COUNTRIES[code].en}?`, `¿Cuál es la capital de ${COUNTRIES[code].es}?`, words(...cities));
const THE: Partial<Record<Code, string>> = { us: 'the United States' };

const question = (id: string, main: Task, en: string, es: string, next: Task): Question => ({ id, ...main, why: both(en, es), next });

const smallest = ['Put these in order, smallest country first', 'Ordena los países, primero el más pequeño'] as const;
const lowest = ['Put these mountains in order, lowest first', 'Ordena las montañas, primero la más baja'] as const;
const fewest = ['Put these in order, fewest people first', 'Ordénalos, primero el que tiene menos gente'] as const;
const southward = ['Put these cities in order, from north to south', 'Ordena las ciudades, de norte a sur'] as const;

export const GEOGRAPHY: Question[] = [
  // Whose flag is this?
  question('flag-jp', whose('jp', 'cn', 'kr', 'th'),
    'The red circle is the sun. Japan is the Land of the Rising Sun.', 'El círculo rojo es el sol. Japón es el país del sol naciente.',
    whose('kr', 'jp', 'cn', 'vn')),
  question('flag-ca', whose('ca', 'pe', 'at', 'dk'),
    'The red leaf is from a maple, a tree that grows all over Canada.', 'La hoja roja es de arce, un árbol muy común en Canadá.',
    whose('lb', 'ca', 'mx', 'it')),
  question('flag-br', whose('br', 'pt', 'jm', 'ar'),
    'The blue circle shows the night sky over Rio de Janeiro.', 'El círculo azul es el cielo de noche sobre Río de Janeiro.',
    whose('ar', 'uy', 'br', 'gr')),
  question('flag-it', whose('it', 'mx', 'ie', 'fr'),
    'Mexico has the same colours, but with an eagle in the middle.', 'México tiene los mismos colores, pero con un águila en el centro.',
    whose('mx', 'it', 'es', 'pe')),
  question('flag-za', whose('za', 'ke', 'jm', 'gh'),
    'The lines that join stand for people coming together.', 'Las líneas que se juntan son la gente que se une.',
    whose('ke', 'za', 'gh', 'eg')),
  question('flag-gr', whose('gr', 'fi', 'ar', 'uy'),
    'Greece has a white cross and nine blue and white stripes.', 'Grecia tiene una cruz blanca y nueve franjas azules y blancas.',
    whose('fi', 'gr', 'no', 'is')),
  question('flag-tr', whose('tr', 'ma', 'eg', 'ch'),
    'Turkey has a white moon and star. Morocco has a green star.', 'Turquía tiene luna y estrella blancas. Marruecos, una estrella verde.',
    whose('ma', 'tr', 'cn', 'vn')),

  // Which flag is it?
  question('find-de', flagOf('de', 'be', 'es', 'nl'),
    "Germany's stripes lie down: black, red and gold. Belgium's stand up.", 'Las franjas de Alemania van tumbadas: negro, rojo y oro. Las de Bélgica, de pie.',
    flagOf('be', 'de', 'fr', 'nl')),
  question('find-se', flagOf('se', 'no', 'dk', 'fi'),
    'Sweden has a yellow cross on blue. Its neighbours have crosses too.', 'Suecia tiene una cruz amarilla sobre azul. Sus vecinos también tienen cruces.',
    flagOf('no', 'is', 'dk', 'se')),
  question('find-au', flagOf('au', 'nz', 'gb', 'us'),
    "Australia's stars are white. New Zealand's four stars are red.", 'Las estrellas de Australia son blancas. Las cuatro de Nueva Zelanda, rojas.',
    flagOf('nz', 'au', 'gb', 'us')),
  question('find-np', flagOf('np', 'in', 'bt', 'ch'),
    'Nepal is the only country whose flag does not have four sides.', 'Nepal es el único país con una bandera que no tiene cuatro lados.',
    flagOf('ch', 'dk', 'np', 'at')),
  question('find-in', flagOf('in', 'ie', 'it', 'hu'),
    'The blue wheel in the middle has 24 spokes.', 'La rueda azul del centro tiene 24 radios.',
    flagOf('ie', 'it', 'in', 'fr')),
  question('stars-us',
    pick('How many stars are on the flag of the United States?', '¿Cuántas estrellas tiene la bandera de Estados Unidos?', words('50', '13', '48', '52')),
    'There is one star for each of the 50 states.', 'Hay una estrella por cada uno de los 50 estados.',
    pick('How many stripes are on the flag of the United States?', '¿Cuántas franjas tiene la bandera de Estados Unidos?', words('13', '50', '7', '10'))),

  // Capitals
  question('capital-au', capital('au', 'Canberra', ['Sydney', 'Sídney'], 'Melbourne', 'Perth'),
    'Sydney is the biggest city, but Canberra was built to be the capital.', 'Sídney es la ciudad más grande, pero Canberra se construyó para ser la capital.',
    capital('nz', 'Wellington', 'Auckland', 'Canberra', 'Queenstown')),
  question('capital-br', capital('br', 'Brasília', ['Rio', 'Río'], ['São Paulo', 'São Paulo'], 'Salvador'),
    'Rio was the capital until 1960. Then Brazil built Brasília.', 'Río fue la capital hasta 1960. Luego Brasil construyó Brasília.',
    capital('ar', 'Buenos Aires', 'Córdoba', 'Rosario', 'Santiago')),
  question('capital-ca', capital('ca', 'Ottawa', 'Toronto', 'Montreal', 'Vancouver'),
    'Toronto is the biggest city, but the parliament is in Ottawa.', 'Toronto es la ciudad más grande, pero el parlamento está en Ottawa.',
    capital('us', 'Washington', ['New York', 'Nueva York'], ['Los Angeles', 'Los Ángeles'], 'Chicago')),
  question('capital-tr', capital('tr', 'Ankara', ['Istanbul', 'Estambul'], ['Izmir', 'Esmirna'], 'Antalya'),
    'Istanbul is bigger, but Ankara has been the capital since 1923.', 'Estambul es más grande, pero Ankara es la capital desde 1923.',
    capital('ma', 'Rabat', 'Casablanca', ['Marrakesh', 'Marrakech'], 'Fez')),

  // Countries and the map
  question('nile',
    pick('In which country does the river Nile reach the sea?', '¿En qué país llega al mar el río Nilo?', names('eg', 'sd', 'et', 'ly')),
    'The Nile flows north and ends in the Mediterranean, in Egypt.', 'El Nilo va hacia el norte y acaba en el Mediterráneo, en Egipto.',
    pick('Which country has most of the Amazon rainforest?', '¿Qué país tiene la mayor parte de la selva del Amazonas?', names('br', 'pe', 'co', 'mx'))),
  question('ocean',
    pick('Which is the biggest ocean?', '¿Cuál es el océano más grande?', words(['Pacific', 'Pacífico'], ['Atlantic', 'Atlántico'], ['Indian', 'Índico'], ['Arctic', 'Ártico'])),
    'The Pacific is bigger than all the land on Earth put together.', 'El Pacífico es más grande que toda la tierra firme junta.',
    pick('Which ocean is between Europe and North America?', '¿Qué océano está entre Europa y América del Norte?', words(['Atlantic', 'Atlántico'], ['Pacific', 'Pacífico'], ['Indian', 'Índico'], ['Southern', 'Antártico']))),
  question('boot',
    pick('Which country looks like a boot on the map?', '¿Qué país parece una bota en el mapa?', names('it', 'gr', 'no', 'pt')),
    'Italy looks like a boot that is kicking the island of Sicily.', 'Italia parece una bota que da una patada a la isla de Sicilia.',
    pick('Which island is next to the toe of Italy?', '¿Qué isla está junto a la punta de la bota de Italia?', words(['Sicily', 'Sicilia'], ['Corsica', 'Córcega'], ['Crete', 'Creta'], ['Cyprus', 'Chipre']))),
  question('language',
    pick('Which language do most people speak in Brazil?', '¿Qué idioma habla la mayoría en Brasil?', words(['Portuguese', 'Portugués'], ['Spanish', 'Español'], ['English', 'Inglés'], ['French', 'Francés'])),
    'Portugal ruled Brazil for about 300 years, and the language stayed.', 'Portugal gobernó Brasil unos 300 años, y el idioma se quedó.',
    pick('Which language do most people speak in Argentina?', '¿Qué idioma habla la mayoría en Argentina?', words(['Spanish', 'Español'], ['Portuguese', 'Portugués'], ['English', 'Inglés'], ['Italian', 'Italiano']))),
  question('neighbour',
    pick('Which of these countries is next to Spain?', '¿Cuál de estos países está al lado de España?', names('pt', 'it', 'de', 'ie')),
    'Portugal is to the west of Spain. France is to the north.', 'Portugal está al oeste de España. Francia está al norte.',
    pick('Which of these countries is next to France?', '¿Cuál de estos países está al lado de Francia?', names('es', 'pt', 'pl', 'gr'))),

  // Put in order
  question('sort-size', sort(...smallest, names('pt', 'es', 'ar', 'ru')),
    'Russia is the biggest country in the world, by far.', 'Rusia es, con mucho, el país más grande del mundo.',
    sort(...smallest, names('mt', 'it', 'cn'))),
  question('sort-mountains', sort(...lowest, words(['Vesuvius', 'Vesubio'], ['Mount Fuji', 'Monte Fuji'], 'Kilimanjaro', 'Everest')),
    'Everest is 8,849 metres high. Kilimanjaro is the highest in Africa.', 'El Everest mide 8849 metros. El Kilimanjaro es el más alto de África.',
    sort(...lowest, words('Teide', 'Mont Blanc', 'Aconcagua'))),
  question('sort-people', sort(...fewest, names('is', 'pt', 'jp', 'in')),
    'India has the most people of any country: more than 1,400 million.', 'India es el país con más gente: más de 1400 millones.',
    sort(...fewest, names('mt', 'es', 'us'))),
  question('sort-north', sort(...southward, words('Oslo', ['Paris', 'París'], ['Cairo', 'El Cairo'], ['Sydney', 'Sídney'])),
    'The equator runs between Cairo and Sydney.', 'El ecuador pasa entre El Cairo y Sídney.',
    sort(...southward, words(['London', 'Londres'], 'Madrid', 'Lima'))),
];

/** Every flag the questions show. */
export const FLAGS = [...new Set(GEOGRAPHY.flatMap((q) => [q, q.next]).flatMap((task) => [task.flag, ...task.answers.map((a) => a.flag)]))].filter(
  (code) => code !== undefined,
);
