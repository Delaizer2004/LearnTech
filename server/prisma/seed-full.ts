import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Починаємо наповнення бази даних...');

  // ==========================================
  // 1. ОНОВЛЕННЯ JAVASCRIPT (Додаємо складніші теми)
  // ==========================================
  console.log('📦 Оновлюємо JavaScript...');
  
  const jsCourse = await prisma.course.upsert({
    where: { slug: 'javascript-basics' },
    update: {},
    create: {
      slug: 'javascript-basics',
      title: 'Основи JavaScript',
      titleEn: 'JavaScript Basics',
      description: 'Вивчіть найпопулярнішу мову програмування з нуля.',
      descriptionEn: 'Learn the most popular programming language from scratch.',
      level: 'Beginner',
      duration: '4 тижні',
    }
  });

  // Додаємо нові уроки до JS
  await prisma.lesson.createMany({
    data: [
      {
        courseId: jsCourse.id,
        title: 'Цикли (Loops)',
        titleEn: 'Loops',
        content: `# Цикли for
Цикли дозволяють повторювати код.
Найпопулярніший - \`for\`.

\`\`\`javascript
for (let i = 0; i < 5; i++) {
  console.log(i);
}
\`\`\`

**Завдання:**
Створіть змінну \`count\` зі значенням 0. Використайте цикл, щоб збільшити її на 1 рівно 10 разів.`,
        contentEn: `# Loops
Loops allow you to repeat code.
**Task:**
Create a variable \`count\` = 0. Use a loop to increment it 10 times.`,
        startCode: `let count = 0;\n// Напиши цикл тут\n`,
        testCode: `if (count !== 10) throw new Error("Змінна count має дорівнювати 10, а у вас " + count); console.log("Success");`
      },
      {
        courseId: jsCourse.id,
        title: 'Функції',
        titleEn: 'Functions',
        content: `# Функції
Функція - це блок коду, який можна викликати.

\`\`\`javascript
function sayHello() {
  return "Hello!";
}
\`\`\`

**Завдання:**
Створіть функцію \`multiply\`, яка приймає два числа і повертає їх добуток.`,
        contentEn: `# Functions
**Task:**
Create a function \`multiply\` that takes two numbers and returns their product.`,
        startCode: `function multiply(a, b) {\n  // Ваш код\n}`,
        testCode: `if (typeof multiply !== 'function') throw new Error("Функція multiply не знайдена"); if (multiply(2, 3) !== 6) throw new Error("multiply(2, 3) має бути 6"); console.log("Success");`
      }
    ]
  });


  // ==========================================
  // 2. СТВОРЕННЯ PYTHON (Новий курс)
  // ==========================================
  console.log('🐍 Створюємо Python...');

  const pythonCourse = await prisma.course.upsert({
    where: { slug: 'python-start' },
    update: {},
    create: {
      slug: 'python-start',
      title: 'Python для Початківців',
      titleEn: 'Python for Beginners',
      description: 'Ідеальна мова для старту. Простий синтаксис та потужні можливості.',
      descriptionEn: 'Perfect language to start. Simple syntax and powerful features.',
      detailedDescription: 'Python використовується в AI, Data Science та веб-розробці. Цей курс навчить вас основам.',
      detailedDescriptionEn: 'Python is used in AI, Data Science, and Web Dev. This course teaches the basics.',
      whatYouWillLearn: 'Змінні та типи\nУмовні оператори\nРобота з рядками',
      whatYouWillLearnEn: 'Variables\nConditionals\nStrings',
      outcomes: 'Python Developer\nData Analyst',
      outcomesEn: 'Python Developer\nData Analyst',
      level: 'Beginner',
      duration: '3 тижні'
    }
  });

  await prisma.lesson.createMany({
    data: [
      {
        courseId: pythonCourse.id,
        title: 'Перша програма',
        titleEn: 'First Program',
        content: `# Hello World
У Python вивести текст на екран дуже просто.

\`\`\`python
print("Hello World")
\`\`\`

**Завдання:**
Створіть змінну \`greeting\` зі значенням "Python is cool".`,
        contentEn: `# Hello World
**Task:**
Create a variable \`greeting\` with the value "Python is cool".`,
        startCode: `greeting = ""`,
        testCode: `if greeting != "Python is cool":\n    raise Exception("Змінна greeting має бути 'Python is cool'")\nprint("Success")`
      },
      {
        courseId: pythonCourse.id,
        title: 'Математика',
        titleEn: 'Math',
        content: `# Арифметика
Python чудово рахує.
**Завдання:**
Порахуйте площу прямокутника зі сторонами 5 та 10 у змінну \`area\`.`,
        contentEn: `# Math
**Task:**
Calculate the area of a rectangle with sides 5 and 10 into variable \`area\`.`,
        startCode: `width = 5\nheight = 10\narea = `,
        testCode: `if area != 50:\n    raise Exception("Площа має бути 50")\nprint("Success")`
      }
    ]
  });


  // ==========================================
  // 3. СТВОРЕННЯ C++ (Новий курс)
  // ==========================================
  console.log('⚙️ Створюємо C++...');

  const cppCourse = await prisma.course.upsert({
    where: { slug: 'cpp-fundamentals' },
    update: {},
    create: {
      slug: 'cpp-fundamentals',
      title: 'Основи C++',
      titleEn: 'C++ Fundamentals',
      description: 'Швидка та потужна мова для створення ігор та систем.',
      descriptionEn: 'Fast and powerful language for games and systems.',
      detailedDescription: 'C++ дає повний контроль над пам\'яттю комп\'ютера.',
      detailedDescriptionEn: 'C++ gives you full control over computer memory.',
      whatYouWillLearn: 'Типи даних\nВвід та вивід\nКомпіляція',
      whatYouWillLearnEn: 'Data Types\nInput/Output\nCompilation',
      outcomes: 'Game Developer\nSystem Engineer',
      outcomesEn: 'Game Developer\nSystem Engineer',
      level: 'Intermediate',
      duration: '2 місяці'
    }
  });

  await prisma.lesson.createMany({
    data: [
      {
        courseId: cppCourse.id,
        title: 'Структура програми',
        titleEn: 'Program Structure',
        content: `# Main функція
Кожна програма на C++ починається з функції \`main\`.

**Завдання:**
Виведіть у консоль число 42.`,
        contentEn: `# Main function
**Task:**
Output the number 42 to the console.`,
        startCode: `#include <iostream>\n\nint main() {\n    // Ваш код тут\n    return 0;\n}`,
        testCode: `// Тести для C++ складніші, зазвичай ми перевіряємо STDOUT (вивід)
        // В рамках Piston API ми просто перевіримо, чи код компілюється і виводить 42`
      }
    ]
  });

  console.log('✅ База даних успішно наповнена!');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());