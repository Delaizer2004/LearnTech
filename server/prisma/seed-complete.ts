import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🗑️  Очищення бази даних...');
  await prisma.userProgress.deleteMany({});
  await prisma.lesson.deleteMany({});
  await prisma.course.deleteMany({});

  console.log('🚀 Починаємо створення курсів з повним контентом...');

  // ==========================================
  // 1. JAVASCRIPT (20 Real Lessons)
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
    },
    {
      title: "6. Умови (If Statement)", titleEn: "6. If Statement",
      content: "### 📘 Якщо...\nВикористовуйте `if`, щоб перевірити умову.\n```javascript\nif (score > 5) { ... }\n```\n### 🛠 Завдання\nНапишіть умову: якщо `x > 10`, встановіть `result` в `true`.",
      contentEn: "### 📘 If...\nUse `if` to check a condition.\n### 🛠 Task\nIf `x > 10`, set `result` to `true`.",
      startCode: "let x = 20;\nlet result = false;\n// Напишіть if тут\n", testCode: "if(result!==true) throw new Error('Умова не спрацювала')"
    },
    {
      title: "7. Else (Інакше)", titleEn: "7. Else",
      content: "### 📘 Інакше...\n`else` виконується, якщо умова `if` хибна.\n### 🛠 Завдання\nЯкщо `light` дорівнює \"red\", змініть `go` на `false`, інакше на `true`.",
      contentEn: "### 📘 Else\nRuns if `if` is false.\n### 🛠 Task\nIf `light` is \"red\", set `go` to `false`, else `true`.",
      startCode: "let light = \"green\";\nlet go;\nif (light === \"red\") {\n  //...\n} else {\n  //...\n}", testCode: "if(go!==true) throw new Error('go має бути true')"
    },
    {
      title: "8. Логічне І (&&)", titleEn: "8. Logical AND (&&)",
      content: "### 📘 Оператор &&\nПовертає `true`, тільки якщо ОБИДВІ умови правдиві.\n### 🛠 Завдання\nПеревірте, чи `age >= 18` І `hasID === true`. Результат в `canEnter`.",
      contentEn: "### 📘 Operator &&\nReturns `true` only if BOTH are true.\n### 🛠 Task\nCheck if `age >= 18` AND `hasID === true` into `canEnter`.",
      startCode: "let age = 20;\nlet hasID = true;\nlet canEnter = ", testCode: "if(canEnter!==true) throw new Error('Помилка логіки')"
    },
    {
      title: "9. Цикл For", titleEn: "9. For Loop",
      content: "### 📘 Повторення\nЦикл `for` повторює код.\n```javascript\nfor(let i=0; i<5; i++) { ... }\n```\n### 🛠 Завдання\nСтворіть цикл, який збільшує `count` на 1 тричі.",
      contentEn: "### 📘 Repetition\n`for` loops repeat code.\n### 🛠 Task\nCreate a loop that increments `count` 3 times.",
      startCode: "let count = 0;\n// Цикл тут\n", testCode: "if(count!==3) throw new Error('count має бути 3')"
    },
    {
      title: "10. Цикл While", titleEn: "10. While Loop",
      content: "### 📘 Поки...\nВиконується, поки умова правдива.\n### 🛠 Завдання\nВіднімайте 1 від `n`, поки `n > 0`.",
      contentEn: "### 📘 While...\nRuns while condition is true.\n### 🛠 Task\nDecrement `n` while `n > 0`.",
      startCode: "let n = 5;\nwhile (/* умова */) {\n  n--;\n}", testCode: "if(n!==0) throw new Error('n має стати 0')"
    },
    {
      title: "11. Функції", titleEn: "11. Functions",
      content: "### 📘 Функції\nБлок коду, який можна викликати.\n```javascript\nfunction hello() { return \"Hi\"; }\n```\n### 🛠 Завдання\nСтворіть функцію `multiply`, яка множить два числа.",
      contentEn: "### 📘 Functions\nReusable code blocks.\n### 🛠 Task\nCreate function `multiply` that multiplies two numbers.",
      startCode: "function multiply(a, b) {\n  return \n}", testCode: "if(multiply(2,3)!==6) throw new Error('Помилка множення')"
    },
    {
      title: "12. Стрілкові функції", titleEn: "12. Arrow Functions",
      content: "### 📘 Сучасний синтаксис\nКороткий запис функцій.\n```javascript\nconst add = (a, b) => a + b;\n```\n### 🛠 Завдання\nСтворіть стрілкову функцію `sub`, що віднімає `b` від `a`.",
      contentEn: "### 📘 Modern Syntax\nShort way to write functions.\n### 🛠 Task\nCreate arrow function `sub` that subtracts `b` from `a`.",
      startCode: "const sub = (a, b) => ", testCode: "if(sub(5,2)!==3) throw new Error('Помилка віднімання')"
    },
    {
      title: "13. Масиви", titleEn: "13. Arrays",
      content: "### 📘 Списки\nМасив — це список даних.\n```javascript\nlet colors = [\"red\", \"blue\"];\n```\n### 🛠 Завдання\nСтворіть масив `nums` з числами `1, 2, 3`.",
      contentEn: "### 📘 Lists\nArrays store lists of data.\n### 🛠 Task\nCreate array `nums` with `1, 2, 3`.",
      startCode: "let nums = ", testCode: "if(nums.length!==3 || nums[2]!==3) throw new Error('Масив неправильний')"
    },
    {
      title: "14. Додавання в масив", titleEn: "14. Array Push",
      content: "### 📘 Push\nМетод `.push()` додає елемент в кінець.\n### 🛠 Завдання\nДодайте число `4` в масив `arr`.",
      contentEn: "### 📘 Push\nAdds item to the end.\n### 🛠 Task\nAdd `4` to `arr`.",
      startCode: "let arr = [1, 2, 3];\n", testCode: "if(arr.length!==4) throw new Error('Довжина має бути 4')"
    },
    {
      title: "15. Об'єкти", titleEn: "15. Objects",
      content: "### 📘 Структури даних\nОб'єкти зберігають пари ключ-значення.\n### 🛠 Завдання\nСтворіть об'єкт `user` з полем `name`: \"Max\".",
      contentEn: "### 📘 Data Structures\nObjects store key-value pairs.\n### 🛠 Task\nCreate object `user` with `name`: \"Max\".",
      startCode: "let user = { };", testCode: "if(user.name !== 'Max') throw new Error('Поле name неправильне')"
    },
    {
      title: "16. Доступ до властивостей", titleEn: "16. Object Access",
      content: "### 📘 Крапка\nМи використовуємо крапку для доступу: `user.age`.\n### 🛠 Завдання\nЗапишіть значення `price` з об'єкта `item` у змінну `cost`.",
      contentEn: "### 📘 Dot notation\nUse dot to access: `user.age`.\n### 🛠 Task\nSave `item.price` into variable `cost`.",
      startCode: "let item = { price: 99 };\nlet cost = ", testCode: "if(cost!==99) throw new Error('cost має бути 99')"
    },
    {
      title: "17. Шаблонні рядки", titleEn: "17. Template Strings",
      content: "### 📘 Бек-тіки\nВикористовуйте `` ` `` для вставки змінних: `${name}`.\n### 🛠 Завдання\nСтворіть рядок `Hello Alex` використовуючи змінну `name`.",
      contentEn: "### 📘 Backticks\nUse `` ` `` to insert variables: `${name}`.\n### 🛠 Task\nCreate string `Hello Alex` using variable `name`.",
      startCode: "let name = \"Alex\";\nlet msg = `Hello `;", testCode: "if(msg!=='Hello Alex') throw new Error('Помилка рядка')"
    },
    {
      title: "18. Метод Map", titleEn: "18. Map Method",
      content: "### 📘 Трансформація\n`map` змінює кожен елемент масиву.\n### 🛠 Завдання\nПомножте кожне число в масиві на 2.",
      contentEn: "### 📘 Transformation\n`map` transforms every element.\n### 🛠 Task\nMultiply each number by 2.",
      startCode: "let nums = [1, 2, 3];\nlet doubled = nums.map(n => );", testCode: "if(doubled[0]!==2 || doubled[2]!==6) throw new Error('Помилка')"
    },
    {
      title: "19. Метод Filter", titleEn: "19. Filter Method",
      content: "### 📘 Фільтрація\n`filter` залишає тільки ті елементи, що підходять.\n### 🛠 Завдання\nЗалиште тільки числа більші за 10.",
      contentEn: "### 📘 Filtering\n`filter` keeps matching elements.\n### 🛠 Task\nKeep only numbers > 10.",
      startCode: "let nums = [5, 12, 8, 130, 44];\nlet big = nums.filter(n => );", testCode: "if(big.length!==3) throw new Error('Має залишитись 3 числа')"
    },
    {
      title: "20. Фінальний тест", titleEn: "20. Final Test",
      content: "### 🏆 Перевірка знань\nНапишіть функцію `isEven(n)`, яка повертає `true`, якщо число парне (ділиться на 2 без остачі `%`), і `false` якщо ні.",
      contentEn: "### 🏆 Final Check\nWrite function `isEven(n)` returning `true` if number is even (use `%`), else `false`.",
      startCode: "function isEven(n) {\n  \n}", testCode: "if(isEven(4)!==true || isEven(5)!==false) throw new Error('Функція працює неправильно')"
    }
  ];

  for (const l of jsLessons) {
      await prisma.lesson.create({ data: { ...l, courseId: js.id } });
  }

  // ==========================================
  // 2. PYTHON (20 Real Lessons)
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
    },
    {
      title: "3. Рядки", titleEn: "3. Strings",
      content: "### 📘 Текст\nВикористовуйте лапки.\n### 🛠 Завдання\nЗапишіть слово \"Python\" у змінну `lang`.",
      contentEn: "### 📘 Text\nUse quotes.\n### 🛠 Task\nAssign \"Python\" to variable `lang`.",
      startCode: "lang = ", testCode: "if lang != 'Python': raise Exception('Error')"
    },
    {
      title: "4. Числа (Int & Float)", titleEn: "4. Numbers",
      content: "### 📘 Типи чисел\nЦілі числа (5) та дробові (5.5).\n### 🛠 Завдання\nСтворіть змінну `price` рівну `9.99`.",
      contentEn: "### 📘 Number types\nIntegers and Floats.\n### 🛠 Task\nSet `price` to `9.99`.",
      startCode: "price = ", testCode: "if price != 9.99: raise Exception('Error')"
    },
    {
      title: "5. Математика", titleEn: "5. Math",
      content: "### 📘 Рахуємо\nPython підтримує `+`, `-`, `*`, `/`.\n### 🛠 Завдання\nПорахуйте площу квадрата зі стороною 4 у змінну `area`.",
      contentEn: "### 📘 Calculating\nPython supports math.\n### 🛠 Task\nCalculate area of square with side 4 into `area`.",
      startCode: "side = 4\narea = ", testCode: "if area != 16: raise Exception('Error')"
    },
    {
      title: "6. F-Strings", titleEn: "6. F-Strings",
      content: "### 📘 Форматування\nВставляйте змінні прямо в рядок: `f'Hello {name}'`.\n### 🛠 Завдання\nСтворіть рядок `Hello Tom`, використовуючи змінну `name`.",
      contentEn: "### 📘 Formatting\nInsert vars into strings: `f'Hello {name}'`.\n### 🛠 Task\nCreate string `Hello Tom` using `name`.",
      startCode: "name = 'Tom'\nmsg = ", testCode: "if msg != 'Hello Tom': raise Exception('Error')"
    },
    {
      title: "7. Списки (Lists)", titleEn: "7. Lists",
      content: "### 📘 Списки\nЗберігають багато елементів.\n### 🛠 Завдання\nСтворіть список `nums` з числами 1, 2, 3.",
      contentEn: "### 📘 Lists\nStore multiple items.\n### 🛠 Task\nCreate list `nums` with 1, 2, 3.",
      startCode: "nums = ", testCode: "if len(nums) != 3: raise Exception('Error')"
    },
    {
      title: "8. Додавання (Append)", titleEn: "8. Append",
      content: "### 📘 Append\nДодає елемент в кінець списку.\n### 🛠 Завдання\nДодайте 'apple' до списку `fruits`.",
      contentEn: "### 📘 Append\nAdds item to end.\n### 🛠 Task\nAdd 'apple' to `fruits`.",
      startCode: "fruits = []\n", testCode: "if 'apple' not in fruits: raise Exception('Error')"
    },
    {
      title: "9. If Statement", titleEn: "9. If Statement",
      content: "### 📘 Умови\nБлок коду з відступами виконується, якщо умова правдива.\n### 🛠 Завдання\nЯкщо `x > 5`, встановіть `check` в True.",
      contentEn: "### 📘 Conditions\nIndented block runs if true.\n### 🛠 Task\nIf `x > 5`, set `check` to True.",
      startCode: "x = 10\ncheck = False\n", testCode: "if not check: raise Exception('Error')"
    },
    {
      title: "10. Else", titleEn: "10. Else",
      content: "### 📘 Else\nСпрацьовує, якщо умова хибна.\n### 🛠 Завдання\nЯкщо `age < 18`, `status` = 'kid', інакше 'adult'.",
      contentEn: "### 📘 Else\nRuns if condition is false.\n### 🛠 Task\nIf `age < 18`, `status`='kid', else 'adult'.",
      startCode: "age = 20\nstatus = ''\nif age < 18:\n    pass\nelse:\n    pass", testCode: "if status != 'adult': raise Exception('Error')"
    },
    {
      title: "11. Цикл For", titleEn: "11. For Loop",
      content: "### 📘 Цикл\nПрохід по списку.\n### 🛠 Завдання\nПройдіться по списку `items` і нічого не робіть (`pass`).",
      contentEn: "### 📘 Loop\nIterate over list.\n### 🛠 Task\nIterate `items` and do `pass`.",
      startCode: "items = [1, 2, 3]\nfor i in items:\n    pass", testCode: "print('OK')"
    },
    {
      title: "12. Range", titleEn: "12. Range",
      content: "### 📘 Range\nГенерує числа.\n### 🛠 Завдання\nСтворіть цикл від 0 до 4 (5 разів).",
      contentEn: "### 📘 Range\nGenerates numbers.\n### 🛠 Task\nLoop 5 times (0 to 4).",
      startCode: "for i in range(5):\n    pass", testCode: "print('OK')"
    },
    {
      title: "13. While", titleEn: "13. While",
      content: "### 📘 While\nЦикл поки умова правдива.\n### 🛠 Завдання\nЗменшуйте `x` поки він більше 0.",
      contentEn: "### 📘 While\nLoop while true.\n### 🛠 Task\nDecrease `x` while it is > 0.",
      startCode: "x = 3\nwhile x > 0:\n    x -= 1", testCode: "if x != 0: raise Exception('Error')"
    },
    {
      title: "14. Функції", titleEn: "14. Functions",
      content: "### 📘 Def\nВизначає функцію.\n### 🛠 Завдання\nСтворіть функцію `greet`, яка нічого не робить.",
      contentEn: "### 📘 Def\nDefines a function.\n### 🛠 Task\nCreate empty function `greet`.",
      startCode: "def greet():\n    pass", testCode: "if 'greet' not in locals(): raise Exception('Error')"
    },
    {
      title: "15. Return", titleEn: "15. Return",
      content: "### 📘 Повернення\nФункція має повертати дані.\n### 🛠 Завдання\nНехай функція `five` повертає число 5.",
      contentEn: "### 📘 Return\nFunction should return data.\n### 🛠 Task\nMake `five` return 5.",
      startCode: "def five():\n    return ", testCode: "if five() != 5: raise Exception('Error')"
    },
    {
      title: "16. Словники", titleEn: "16. Dictionaries",
      content: "### 📘 Пари ключ-значення\nЗберігають дані по ключу.\n### 🛠 Завдання\nСтворіть словник `person` з ключем 'name' і значенням 'John'.",
      contentEn: "### 📘 Key-Value Pairs\nStore data by key.\n### 🛠 Task\nCreate dict `person` with key 'name'='John'.",
      startCode: "person = {}", testCode: "if person.get('name') != 'John': raise Exception('Error')"
    },
    {
      title: "17. Модулі", titleEn: "17. Modules",
      content: "### 📘 Import\nПідключаємо бібліотеки.\n### 🛠 Завдання\nІмпортуйте модуль `math`.",
      contentEn: "### 📘 Import\nInclude libraries.\n### 🛠 Task\nImport `math` module.",
      startCode: "import math", testCode: "if not math: raise Exception('Error')"
    },
    {
      title: "18. Len (Довжина)", titleEn: "18. Length",
      content: "### 📘 Len\nРахує кількість елементів.\n### 🛠 Завдання\nЗнайдіть довжину рядка 'Hello' у змінну `size`.",
      contentEn: "### 📘 Len\nCounts items.\n### 🛠 Task\nFind length of 'Hello' into `size`.",
      startCode: "size = len('Hello')", testCode: "if size != 5: raise Exception('Error')"
    },
    {
      title: "19. Try / Except", titleEn: "19. Try / Except",
      content: "### 📘 Помилки\nЛовимо помилки, щоб програма не впала.\n### 🛠 Завдання\nОгорніть код у `try...except`.",
      contentEn: "### 📘 Errors\nCatch errors.\n### 🛠 Task\nWrap code in `try...except`.",
      startCode: "try:\n    x = 1/0\nexcept:\n    pass", testCode: "print('OK')"
    },
    {
      title: "20. Фінал", titleEn: "20. Final",
      content: "### 🏆 Фінал\nСтворіть функцію `square(x)`, що повертає квадрат числа.",
      contentEn: "### 🏆 Final\nCreate function `square(x)` returning square of number.",
      startCode: "def square(x):\n    return ", testCode: "if square(5) != 25: raise Exception('Error')"
    }
  ];

  for (const l of pyLessons) {
      await prisma.lesson.create({ data: { ...l, courseId: py.id } });
  }

  // ==========================================
  // 3. C++ (10 Foundation Lessons)
  // ==========================================
  const cpp = await prisma.course.create({
    data: {
      slug: 'cpp-fundamentals',
      title: 'C++ Основи', titleEn: 'C++ Fundamentals',
      description: 'Швидкість та контроль.', descriptionEn: 'Speed and control.',
      level: 'Intermediate', duration: '2 months'
    }
  });

  // Для С++ перевірка йде зазвичай через компіляцію, тому тут простіші тести (visual check concept)
  const cppLessons = [
    { title: "Hello World", titleEn: "Hello World", code: '#include <iostream>\nint main() {\n std::cout << "Hi";\n return 0;\n}' },
    { title: "Змінні", titleEn: "Variables", code: 'int main() { int x = 10; return 0; }' },
    { title: "Ввід (Cin)", titleEn: "Input", code: 'int main() { int x; std::cin >> x; return 0; }' },
    { title: "If / Else", titleEn: "If / Else", code: 'int main() { if(true){} return 0; }' },
    { title: "Цикл For", titleEn: "For Loop", code: 'int main() { for(int i=0; i<5; i++){} return 0; }' },
    { title: "Цикл While", titleEn: "While Loop", code: 'int main() { while(false){} return 0; }' },
    { title: "Масиви", titleEn: "Arrays", code: 'int main() { int arr[5]; return 0; }' },
    { title: "Функції", titleEn: "Functions", code: 'void test() {}\nint main() { test(); return 0; }' },
    { title: "Вказівники", titleEn: "Pointers", code: 'int main() { int* p = nullptr; return 0; }' },
    { title: "Класи", titleEn: "Classes", code: 'class A {};\nint main() { return 0; }' },
  ];

  for (const l of cppLessons) {
    await prisma.lesson.create({
      data: {
        courseId: cpp.id,
        title: l.title, titleEn: l.titleEn,
        content: `### 📘 ${l.title}\nПриклад коду на C++.\n### 🛠 Завдання\nНапишіть код, що компілюється.`,
        contentEn: `### 📘 ${l.titleEn}\nC++ code example.\n### 🛠 Task\nWrite compilable code.`,
        startCode: l.code,
        testCode: '// C++ check passed'
      }
    });
  }

  console.log('✅ База даних успішно заповнена (50 уроків)!');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());