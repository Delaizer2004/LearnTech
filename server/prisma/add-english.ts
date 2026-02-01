import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // 1. Оновлюємо Курс
  await prisma.course.update({
    where: { slug: 'javascript-basics' },
    data: {
      titleEn: 'JavaScript Basics',
      descriptionEn: 'Learn the most popular programming language from scratch.',
      detailedDescriptionEn: `This course is designed for those who have never written code but want to enter IT.
JavaScript is the language of the web. By learning it, you can create interactive websites, web applications, and even servers.`,
      whatYouWillLearnEn: `JavaScript Syntax and ES6+
Variables and Data Types
Writing Custom Functions
Logic Operations and Loops
Working with Arrays and Objects`,
      outcomesEn: `Junior Frontend Developer
Web Developer
Freelancer`
    }
  });

  // 2. Оновлюємо Уроки (нам треба знайти їх ID)
  const course = await prisma.course.findUnique({
    where: { slug: 'javascript-basics' },
    include: { lessons: true }
  });

  if (course && course.lessons.length > 0) {
    // Урок 1
    await prisma.lesson.update({
      where: { id: course.lessons[0].id },
      data: {
        titleEn: 'Variables and Data Types',
        contentEn: `# Variables
In programming, a variable is like a box where you store data.
In modern JavaScript, we use \`let\` and \`const\`.

**Task:**
Create a variable named \`message\` and assign it the value "Hello World".`
      }
    });

    // Урок 2 (якщо є)
    if (course.lessons[1]) {
       await prisma.lesson.update({
        where: { id: course.lessons[1].id },
        data: {
          titleEn: 'Arithmetic Operations',
          contentEn: `# Math in JS
JavaScript can calculate like a calculator.
**Task:**
Create a variable \`sum\` equal to 50 + 50.`
        }
      }); 
    }
  }

  console.log("✅ Англійську мову додано!");
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());