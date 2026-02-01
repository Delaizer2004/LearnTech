import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// ТИПИ ДАНИХ ДЛЯ ЗРУЧНОСТІ
interface LessonData {
  title: string;
  titleEn: string;
  content: string;
  contentEn: string;
  startCode: string;
  testCode: string;
}

// === ДАНІ КУРСІВ ===

// 1. JAVASCRIPT CURRICULUM (20 уроків)
const jsLessons: LessonData[] = [
  {
    title: "Змінні (Variables)", titleEn: "Variables",
    content: "Створіть змінну `x` і присвойте їй число 10.", contentEn: "Create variable `x` and assign 10 to it.",
    startCode: "let x = ", testCode: "if(x!==10) throw new Error('x має бути 10')"
  },
  {
    title: "Типи даних", titleEn: "Data Types",
    content: "Створіть стрічкову змінну `name` з вашим іменем.", contentEn: "Create a string variable `name` with your name.",
    startCode: "let name = ", testCode: "if(typeof name !== 'string') throw new Error('name має бути рядком')"
  },
  {
    title: "Арифметика", titleEn: "Arithmetic",
    content: "Створіть змінну `sum` яка дорівнює 15 + 5.", contentEn: "Create variable `sum` equal to 15 + 5.",
    startCode: "let sum = ", testCode: "if(sum!==20) throw new Error('sum має бути 20')"
  },
  {
    title: "Рядкові операції", titleEn: "String Operations",
    content: "Об'єднайте слова 'Hello' та 'World' у змінну `greet`.", contentEn: "Concatenate 'Hello' and 'World' into `greet`.",
    startCode: "let greet = 'Hello' + ", testCode: "if(!greet.includes('World')) throw new Error('Немає слова World')"
  },
  {
    title: "Умови (If/Else)", titleEn: "Conditions",
    content: "Створіть змінну `isAdult`. Якщо `age` >= 18, вона true.", contentEn: "Set `isAdult` to true if `age` >= 18.",
    startCode: "let age = 20;\nlet isAdult = ", testCode: "if(isAdult!==true) throw new Error('Помилка логіки')"
  },
  {
    title: "Тернарний оператор", titleEn: "Ternary Operator",
    content: "Використайте `?`, щоб присвоїти `status` 'Admin' або 'User'.", contentEn: "Use `?` to set `status`.",
    startCode: "let role = 1;\nlet status = role === 1 ? ", testCode: "if(status!=='Admin') throw new Error('Помилка')"
  },
  {
    title: "Цикл For", titleEn: "For Loop",
    content: "Збільшіть `counter` на 1 п'ять разів.", contentEn: "Increment `counter` 5 times.",
    startCode: "let counter = 0;\nfor(let i=0; i<5; i++) {\n  \n}", testCode: "if(counter!==5) throw new Error('counter має бути 5')"
  },
  {
    title: "Цикл While", titleEn: "While Loop",
    content: "Поки `i < 3`, додавайте 1 до `i`.", contentEn: "While `i < 3`, add 1 to `i`.",
    startCode: "let i = 0;\nwhile ", testCode: "if(i!==3) throw new Error('i має бути 3')"
  },
  {
    title: "Функції", titleEn: "Functions",
    content: "Створіть функцію `add(a, b)`, що повертає суму.", contentEn: "Create function `add(a,b)` returning sum.",
    startCode: "function add(a, b) {\n  \n}", testCode: "if(add(2,2)!==4) throw new Error('Помилка функції')"
  },
  {
    title: "Стрілкові функції", titleEn: "Arrow Functions",
    content: "Перепишіть функцію як стрілкову `const sub`.", contentEn: "Rewrite as arrow function `const sub`.",
    startCode: "const sub = (a, b) => ", testCode: "if(sub(5,2)!==3) throw new Error('Помилка')"
  },
  {
    title: "Масиви", titleEn: "Arrays",
    content: "Створіть масив `nums` з числами 1, 2, 3.", contentEn: "Create array `nums` with 1, 2, 3.",
    startCode: "let nums = ", testCode: "if(nums.length!==3) throw new Error('Довжина має бути 3')"
  },
  {
    title: "Методи масивів (Push)", titleEn: "Array Push",
    content: "Додайте число 4 в масив `arr`.", contentEn: "Add 4 to `arr`.",
    startCode: "let arr = [1, 2, 3];\n", testCode: "if(arr.length!==4) throw new Error('Не додали елемент')"
  },
  {
    title: "Об'єкти", titleEn: "Objects",
    content: "Створіть об'єкт `user` з полем `name`.", contentEn: "Create object `user` with `name` field.",
    startCode: "let user = { };", testCode: "if(!user.name) throw new Error('Немає поля name')"
  },
  {
    title: "Доступ до об'єктів", titleEn: "Object Access",
    content: "Отримайте `age` з об'єкта в змінну `myAge`.", contentEn: "Get `age` into `myAge`.",
    startCode: "let person = { age: 25 };\nlet myAge = ", testCode: "if(myAge!==25) throw new Error('Помилка')"
  },
  {
    title: "Деструктуризація", titleEn: "Destructuring",
    content: "Витягніть `id` з об'єкта.", contentEn: "Extract `id` from object.",
    startCode: "let data = { id: 100 };\nconst { } = data;", testCode: "if(id!==100) throw new Error('Помилка')"
  },
  {
    title: "Шаблонні рядки", titleEn: "Template Literals",
    content: "Використайте бек-тіки ` ` для створення рядка.", contentEn: "Use backticks.",
    startCode: "let w = 'World';\nlet msg = `Hello ${w}`;", testCode: "if(msg!=='Hello World') throw new Error('Помилка')"
  },
  {
    title: "Spread оператор", titleEn: "Spread Operator",
    content: "Об'єднайте два масиви в `all`.", contentEn: "Merge two arrays into `all`.",
    startCode: "let a=[1], b=[2];\nlet all = [...a, ...b];", testCode: "if(all.length!==2) throw new Error('Помилка')"
  },
  {
    title: "Map метод", titleEn: "Map Method",
    content: "Подвойте кожне число в масиві `doubled`.", contentEn: "Double each number.",
    startCode: "let src = [1, 2];\nlet doubled = src.map(x => )", testCode: "if(doubled[0]!==2) throw new Error('Помилка')"
  },
  {
    title: "Filter метод", titleEn: "Filter Method",
    content: "Залиште тільки числа більше 5.", contentEn: "Keep numbers > 5.",
    startCode: "let arr = [1, 10];\nlet res = arr.filter(x => )", testCode: "if(res.length!==1) throw new Error('Помилка')"
  },
  {
    title: "Try / Catch", titleEn: "Try / Catch",
    content: "Огорніть код в try/catch блок.", contentEn: "Wrap code in try/catch.",
    startCode: "try {\n  error;\n} catch(e) { }", testCode: "console.log('Test OK')"
  }
];

// 2. PYTHON CURRICULUM (20 уроків)
const pyLessons: LessonData[] = [
  {
    title: "Print", titleEn: "Print",
    content: "Виведіть 'Hi' в консоль.", contentEn: "Print 'Hi' to console.",
    startCode: "print('Hi')", testCode: "if 'Hi' not in _code: raise Exception('Error')"
  },
  {
    title: "Змінні", titleEn: "Variables",
    content: "Створіть `x` рівне 5.", contentEn: "Set `x` to 5.",
    startCode: "x = ", testCode: "if x != 5: raise Exception('x must be 5')"
  },
  {
    title: "Float (Дробові)", titleEn: "Floats",
    content: "Створіть `pi` рівне 3.14.", contentEn: "Set `pi` to 3.14.",
    startCode: "pi = ", testCode: "if pi != 3.14: raise Exception('Error')"
  },
  {
    title: "Рядки", titleEn: "Strings",
    content: "Збережіть 'Python' у змінну `lang`.", contentEn: "Save 'Python' to `lang`.",
    startCode: "lang = ", testCode: "if lang != 'Python': raise Exception('Error')"
  },
  {
    title: "F-Strings", titleEn: "F-Strings",
    content: "Використайте f-string для вставки імені.", contentEn: "Use f-string.",
    startCode: "name='Bob'\nmsg = f'Hello {name}'", testCode: "if msg != 'Hello Bob': raise Exception('Error')"
  },
  {
    title: "Списки", titleEn: "Lists",
    content: "Створіть список `lst` з 1, 2.", contentEn: "Create list `lst` with 1, 2.",
    startCode: "lst = [1, 2]", testCode: "if len(lst) != 2: raise Exception('Error')"
  },
  {
    title: "Додавання в список", titleEn: "List Append",
    content: "Додайте 3 до списку.", contentEn: "Append 3 to list.",
    startCode: "l = [1, 2]\nl.append(3)", testCode: "if l[-1] != 3: raise Exception('Error')"
  },
  {
    title: "Словники", titleEn: "Dictionaries",
    content: "Створіть словник `d` з ключем 'a': 1.", contentEn: "Create dict `d` with key 'a': 1.",
    startCode: "d = {'a': 1}", testCode: "if d['a'] != 1: raise Exception('Error')"
  },
  {
    title: "If / Else", titleEn: "If / Else",
    content: "Перевірте чи `x` більше 0.", contentEn: "Check if `x` > 0.",
    startCode: "x = 10\nif x > 0:\n    res = True", testCode: "if res != True: raise Exception('Error')"
  },
  {
    title: "Цикл For", titleEn: "For Loop",
    content: "Пройдіться по списку.", contentEn: "Iterate list.",
    startCode: "for i in range(3):\n    pass", testCode: "print('OK')"
  },
  {
    title: "Цикл While", titleEn: "While Loop",
    content: "Поки x > 0 віднімайте 1.", contentEn: "While x > 0 subtract 1.",
    startCode: "x = 3\nwhile x > 0:\n    x -= 1", testCode: "if x != 0: raise Exception('Error')"
  },
  {
    title: "Функції", titleEn: "Functions",
    content: "Напишіть функцію `get_one` що повертає 1.", contentEn: "Func `get_one` returns 1.",
    startCode: "def get_one():\n    return 1", testCode: "if get_one() != 1: raise Exception('Error')"
  },
  {
    title: "Аргументи", titleEn: "Arguments",
    content: "Функція суми.", contentEn: "Sum function.",
    startCode: "def add(a, b):\n    return a + b", testCode: "if add(1,2) != 3: raise Exception('Error')"
  },
  {
    title: "Модулі", titleEn: "Modules",
    content: "Імпортуйте `math`.", contentEn: "Import `math`.",
    startCode: "import math", testCode: "if math.pi < 3: raise Exception('Error')"
  },
  {
    title: "Return", titleEn: "Return",
    content: "Поверніть результат.", contentEn: "Return result.",
    startCode: "def func(): return True", testCode: "if not func(): raise Exception('Error')"
  },
  {
    title: "Boolean", titleEn: "Boolean",
    content: "Встановіть `flag` в True.", contentEn: "Set `flag` to True.",
    startCode: "flag = True", testCode: "if not flag: raise Exception('Error')"
  },
  {
    title: "Not operator", titleEn: "Not operator",
    content: "Інвертуйте значення.", contentEn: "Invert value.",
    startCode: "x = True\ny = not x", testCode: "if y: raise Exception('Error')"
  },
  {
    title: "And / Or", titleEn: "And / Or",
    content: "Логічне І.", contentEn: "Logical AND.",
    startCode: "res = True and True", testCode: "if not res: raise Exception('Error')"
  },
  {
    title: "Break", titleEn: "Break",
    content: "Зупиніть цикл.", contentEn: "Stop loop.",
    startCode: "for i in range(5):\n    break", testCode: "print('OK')"
  },
  {
    title: "Try Except", titleEn: "Try Except",
    content: "Обробіть помилку.", contentEn: "Handle error.",
    startCode: "try:\n 1/0\nexcept:\n pass", testCode: "print('OK')"
  }
];

// 3. C++ CURRICULUM (20 уроків - simplified checks)
const cppLessons: LessonData[] = [];
// Генеруємо 20 простих уроків для C++
const cppTopics = [
  ["Hello World", "Main Function", "Output `Hello`", `#include <iostream>\nint main() {\n std::cout << "Hello";\n return 0;\n}`],
  ["Variables", "Int", "Create int `x` = 5", `int main() { int x = 5; return 0; }`],
  ["Comments", "Comments", "Add a comment", `int main() { // comment \n return 0; }`],
  ["Input", "Cin", "Read variable (mock)", `int main() { int x; return 0; }`],
  ["Arithmetic", "Plus", "Sum 2+2", `int main() { int sum = 2+2; return 0; }`],
  ["If Statement", "If", "Check condition", `int main() { if(true) {} return 0; }`],
  ["Else", "Else", "Else block", `int main() { if(false) {} else {} return 0; }`],
  ["While Loop", "While", "Loop structure", `int main() { while(false) {} return 0; }`],
  ["For Loop", "For", "Loop 0 to 9", `int main() { for(int i=0;i<10;i++) {} return 0; }`],
  ["Arrays", "Array", "Create array", `int main() { int arr[5]; return 0; }`],
  ["Strings", "String", "Create string", `#include <string>\nint main() { std::string s = "Hi"; return 0; }`],
  ["Pointers", "Pointer", "Create pointer", `int main() { int* p; return 0; }`],
  ["References", "Reference", "Create ref", `int main() { int a=1; int& r = a; return 0; }`],
  ["Functions", "Function", "Void function", `void func() {}\nint main() { func(); return 0; }`],
  ["Return", "Return", "Return 1", `int get() { return 1; }\nint main() { return 0; }`],
  ["Switch", "Switch", "Switch case", `int main() { int x=1; switch(x){ case 1: break; } return 0; }`],
  ["Boolean", "Bool", "Bool type", `int main() { bool b = true; return 0; }`],
  ["Math", "Math", "Multiplication", `int main() { int x = 5*5; return 0; }`],
  ["Classes", "Class", "Define class", `class MyClass {};\nint main() { return 0; }`],
  ["Objects", "Object", "Create object", `class A {};\nint main() { A obj; return 0; }`]
];

cppTopics.forEach((t) => {
  cppLessons.push({
    title: t[0],
    titleEn: t[1],
    content: `# ${t[0]}\n${t[2]}`,
    contentEn: `# ${t[1]}\n${t[2]} (English)`,
    startCode: t[3],
    testCode: "// Visual check only for C++"
  });
});


// === ГОЛОВНА ФУНКЦІЯ СІДЕРА ===
async function main() {
  console.log('🗑️ Очищення бази даних...');
  
  // Видаляємо все, щоб не було дублікатів (спочатку прогрес, потім уроки, потім курси)
  await prisma.userProgress.deleteMany({});
  await prisma.lesson.deleteMany({});
  await prisma.course.deleteMany({});

  console.log('🚀 Створення курсів та уроків...');

  // 1. JS
  const js = await prisma.course.create({
    data: {
      slug: 'javascript-basics',
      title: 'JavaScript Основи', titleEn: 'JavaScript Basics',
      description: 'Найпопулярніша мова вебу.', descriptionEn: 'The most popular web language.',
      detailedDescription: 'Повний курс по JS.', detailedDescriptionEn: 'Full JS course.',
      level: 'Beginner', duration: '4 тижні'
    }
  });
  
  for (const l of jsLessons) {
    await prisma.lesson.create({ data: { ...l, courseId: js.id } });
  }

  // 2. Python
  const py = await prisma.course.create({
    data: {
      slug: 'python-start',
      title: 'Python Старт', titleEn: 'Python Start',
      description: 'Потужна мова для бекенду.', descriptionEn: 'Powerful language for backend.',
      detailedDescription: 'Курс по Python.', detailedDescriptionEn: 'Python course.',
      level: 'Beginner', duration: '3 тижні'
    }
  });

  for (const l of pyLessons) {
    await prisma.lesson.create({ data: { ...l, courseId: py.id } });
  }

  // 3. C++
  const cpp = await prisma.course.create({
    data: {
      slug: 'cpp-basic',
      title: 'C++ Основи', titleEn: 'C++ Basics',
      description: 'Швидка системна мова.', descriptionEn: 'Fast system language.',
      detailedDescription: 'Вступ до C++.', detailedDescriptionEn: 'Intro to C++.',
      level: 'Intermediate', duration: '2 місяці'
    }
  });

  for (const l of cppLessons) {
    await prisma.lesson.create({ data: { ...l, courseId: cpp.id } });
  }

  console.log('✅ База даних успішно заповнена (60 уроків)!');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());