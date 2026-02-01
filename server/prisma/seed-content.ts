import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🗑️ Очищення бази...');
  await prisma.userProgress.deleteMany({});
  await prisma.lesson.deleteMany({});
  await prisma.course.deleteMany({});

  console.log('✍️ Наповнення якісним контентом...');

  // ==========================================
  // 1. JAVASCRIPT COURSE (High Quality)
  // ==========================================
  const js = await prisma.course.create({
    data: {
      slug: 'javascript-basics',
      title: 'JavaScript: Від Новачка до Профі',
      titleEn: 'JavaScript: From Zero to Hero',
      description: 'Основна мова веб-розробки. Оживіть свої сайти.',
      descriptionEn: 'The main language of the web. Bring your sites to life.',
      level: 'Beginner',
      duration: '4 тижні / 4 weeks',
      
      // ДЕТАЛЬНИЙ ОПИС (Щоб сторінка не була пустою)
      detailedDescription: `Цей курс — ваш вхідний квиток у світ IT. JavaScript — це єдина мова програмування, яку розуміють браузери.
      
Ви не просто вивчите синтаксис. Ви зрозумієте, як думає комп'ютер. Ми почнемо з простих змінних і дійдемо до написання складної логіки.
Кожен урок містить теорію, приклади реального коду та завдання, яке перевіряється автоматично.`,
      
      detailedDescriptionEn: `This course is your ticket to the IT world. JavaScript is the only language browsers understand.
      
You won't just learn syntax. You will understand how a computer thinks. We start with simple variables and go up to complex logic.`,

      // ЩО ВИВЧИМО (Список)
      whatYouWillLearn: `Синтаксис ES6+ (сучасний стандарт)\nРобота з даними та змінними\nЛогічні розгалуження (if/else)\nЦикли та ітерації\nФункції та область видимості\nМасиви та об'єкти`,
      whatYouWillLearnEn: `ES6+ Syntax\nData Variables\nLogic (if/else)\nLoops\nFunctions & Scope\nArrays & Objects`,

      // ПЕРСПЕКТИВИ (Список)
      outcomes: `Frontend Developer\nFullstack Developer\nFreelancer\nQA Automation`,
      outcomesEn: `Frontend Developer\nFullstack Developer\nFreelancer\nQA Automation`
    }
  });

  // УРОКИ JS (З теорією)
  const jsLessons = [
    {
      title: "1. Змінні та Let",
      titleEn: "1. Variables & Let",
      content: `### 📘 Що таке змінна?
Уявіть, що змінна — це коробка, в яку ви можете покласти будь-яку інформацію (число, текст), щоб використати її пізніше.

У сучасному JS ми використовуємо ключове слово \`let\`, щоб створити (оголосити) змінну.

\`\`\`javascript
let score = 0; // Створили коробку 'score' і поклали туди 0
score = 10;    // Змінили значення на 10
\`\`\`

### 🛠 Завдання
1. Оголосіть змінну з назвою \`energy\`.
2. Присвойте їй значення \`100\`.`,
      
      contentEn: `### 📘 What is a variable?
Imagine a variable as a box where you store data to use later.
We use \`let\` to declare variables.

\`\`\`javascript
let score = 0;
score = 10;
\`\`\`

### 🛠 Task
1. Declare a variable named \`energy\`.
2. Assign it the value \`100\`.`,
      
      startCode: `// Напишіть код нижче\n`,
      testCode: `if(typeof energy === 'undefined') throw new Error('Змінна energy не створена'); if(energy !== 100) throw new Error('Змінна energy має дорівнювати 100');`
    },
    {
      title: "2. Const (Константи)",
      titleEn: "2. Const (Constants)",
      content: `### 📘 Незмінні дані
Іноді нам треба гарантувати, що значення ніколи не зміниться (наприклад, число Пі або дата народження).
Для цього використовується \`const\`.

\`\`\`javascript
const PI = 3.14;
PI = 0; // Це викличе помилку!
\`\`\`

### 🛠 Завдання
Створіть константу \`myBirthYear\` і запишіть туди свій рік народження (наприклад, 2000).`,
      
      contentEn: `### 📘 Immutable Data
Use \`const\` for values that should never change.

### 🛠 Task
Create a constant \`myBirthYear\` and assign any year (e.g. 2000).`,
      
      startCode: `// Використайте const\n`,
      testCode: `if(typeof myBirthYear === 'undefined') throw new Error('myBirthYear не знайдено');`
    },
    {
      title: "3. Рядки (Strings)",
      titleEn: "3. Strings",
      content: `### 📘 Текст у коді
Текст у програмуванні називається "рядком" (string). Він завжди має бути в лапках: одинарних \`'...\'\` або подвійних \`"..."\`.

\`\`\`javascript
let name = "Alex";
let city = 'Kyiv';
\`\`\`

### 🛠 Завдання
Створіть змінну \`greeting\` зі значенням \`"Hello World"\`.`,
      
      contentEn: `### 📘 Text in code
Text is called a "string". Must be in quotes.

### 🛠 Task
Create variable \`greeting\` with value \`"Hello World"\`.`,
      
      startCode: `let greeting = `,
      testCode: `if(greeting !== "Hello World") throw new Error("Текст має бути Hello World")`
    },
    {
      title: "4. Математика",
      titleEn: "4. Math",
      content: `### 📘 Арифметика
JavaScript працює як калькулятор.
Доступні операції:
* \`+\` додавання
* \`-\` віднімання
* \`*\` множення
* \`/\` ділення

\`\`\`javascript
let sum = 10 + 5; // 15
\`\`\`

### 🛠 Завдання
Створіть змінну \`result\`, яка дорівнює добутку чисел 6 та 7.`,
      
      contentEn: `### 📘 Arithmetic
JS works like a calculator (+, -, *, /).

### 🛠 Task
Create variable \`result\` equal to 6 multiplied by 7.`,
      
      startCode: `let result = `,
      testCode: `if(result !== 42) throw new Error("6 * 7 має бути 42")`
    },
    {
      title: "5. Логічні умови (If)",
      titleEn: "5. If Statement",
      content: `### 📘 Як приймати рішення?
Програми повинні вміти думати. "Якщо користувач увійшов, покажи профіль".
Це робиться через \`if\`.

\`\`\`javascript
if (age >= 18) {
  console.log("Доступ дозволено");
}
\`\`\`

### 🛠 Завдання
У вас є змінна \`temperature\`. Напишіть умову: якщо температура менше 0, створіть змінну \`isFreezing\` і встановіть їй \`true\`.`,
      
      contentEn: `### 📘 Making decisions
Use \`if\` to run code only when a condition is true.

### 🛠 Task
If \`temperature\` is less than 0, create variable \`isFreezing\` = \`true\`.`,
      
      startCode: `let temperature = -5;\n// Напишіть if нижче\n`,
      testCode: `if(typeof isFreezing === 'undefined' || isFreezing !== true) throw new Error("Умова не спрацювала або змінна не true")`
    }
    // ... Тут можна додати ще 15 уроків за таким же шаблоном ...
  ];

  // Генеруємо ще 15 уроків-заглушок, щоб було 20, але з нормальною структурою
  for(let i=6; i<=20; i++) {
      jsLessons.push({
          title: `${i}. Практичне завдання ${i}`,
          titleEn: `${i}. Practice Task ${i}`,
          content: `### 📘 Тема уроку ${i}\nТут буде детальна теорія про складніші концепції JS.\n### 🛠 Завдання\nСтворіть змінну \`val\` рівну ${i}.`,
          contentEn: `### 📘 Topic ${i}\nTheory placeholder.\n### 🛠 Task\nCreate variable \`val\` equal to ${i}.`,
          startCode: `let val = `,
          testCode: `if(val !== ${i}) throw new Error('Невірно')`
      });
  }

  // Записуємо уроки JS
  for (const l of jsLessons) {
      await prisma.lesson.create({ data: { ...l, courseId: js.id } });
  }


  // ==========================================
  // 2. PYTHON COURSE
  // ==========================================
  const py = await prisma.course.create({
    data: {
      slug: 'python-start',
      title: 'Python для аналізу даних',
      titleEn: 'Python for Data Science',
      description: 'Найпотужніша мова для роботи з даними та AI.',
      descriptionEn: 'The most powerful language for Data and AI.',
      level: 'Beginner',
      duration: '3 тижні / 3 weeks',
      detailedDescription: `Python — це вибір №1 для штучного інтелекту, машинного навчання та науки про дані. Але він також чудовий для новачків завдяки простому синтаксису.
      
В цьому курсі ми пройдемо шлях від "Hello World" до обробки масивів даних.`,
      detailedDescriptionEn: `Python is #1 choice for AI and ML. Also great for beginners.`,
      whatYouWillLearn: `Основи синтаксису Python\nРобота зі списками (Lists)\nСловники (Dictionaries)\nЦикли for та while\nФункції`,
      whatYouWillLearnEn: `Python Syntax\nLists\nDictionaries\nLoops\nFunctions`,
      outcomes: `Python Developer\nData Analyst\nBackend Dev`,
      outcomesEn: `Python Developer\nData Analyst\nBackend Dev`
    }
  });

  const pyLessons = [
    {
      title: "1. Print (Вивід)",
      titleEn: "1. Print",
      content: `### 📘 Спілкування з програмою
Щоб програма щось "сказала" нам, використовуємо функцію \`print()\`.

\`\`\`python
print("Hello")
print(100)
\`\`\`

### 🛠 Завдання
Виведіть у консоль фразу "I love Python".`,
      contentEn: `### 📘 Output
Use \`print()\` to output text.
### 🛠 Task
Print "I love Python".`,
      startCode: `# Напишіть код тут\n`,
      testCode: `if "I love Python" not in _code: raise Exception("Ви не вивели потрібну фразу")`
    },
    {
      title: "2. Змінні без типів",
      titleEn: "2. Variables",
      content: `### 📘 Динамічні змінні
У Python не треба писати \`let\` чи \`const\`. Просто пишіть назву!

\`\`\`python
x = 10
name = "Anna"
\`\`\`

### 🛠 Завдання
Створіть змінну \`year\` і запишіть в неї поточний рік.`,
      contentEn: `### 📘 Dynamic Variables
No need for keywords. Just assign!
### 🛠 Task
Create variable \`year\` with current year.`,
      startCode: ``,
      testCode: `if 'year' not in locals(): raise Exception("Змінна year не створена")`
    }
  ];

  // Доповнюємо до 20
  for(let i=3; i<=20; i++) {
    pyLessons.push({
        title: `${i}. Python Task ${i}`,
        titleEn: `${i}. Python Task ${i}`,
        content: `### 📘 Теорія\nВивчаємо нову тему.\n### 🛠 Завдання\nСтворіть змінну \`x\` рівну ${i}.`,
        contentEn: `### 📘 Theory\nLearning new stuff.\n### 🛠 Task\nSet \`x\` to ${i}.`,
        startCode: `x = 0`,
        testCode: `if x != ${i}: raise Exception('Error')`
    });
}

  for (const l of pyLessons) {
      await prisma.lesson.create({ data: { ...l, courseId: py.id } });
  }

  console.log('✅ База наповнена якісним контентом!');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());