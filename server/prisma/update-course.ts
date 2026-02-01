import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.course.update({
    where: { slug: 'javascript-basics' },
    data: {
      level: 'Початковий',
      duration: '4 тижні',
      detailedDescription: `Цей курс розроблений для тих, хто ніколи не писав код, але хоче увійти в IT.
JavaScript — це мова вебу. Вивчивши її, ви зможете створювати інтерактивні сайти, веб-додатки та навіть сервери.

Ми почнемо з абсолютних основ і дійдемо до створення реальних алгоритмів. Ніякої "сухої" теорії — тільки практика в редакторі.`,
      whatYouWillLearn: `Синтаксис JavaScript та ES6+
Робота зі змінними та типами даних
Написання власних функцій
Логічні операції та цикли
Робота з масивами та об'єктами`,
      outcomes: `Junior Frontend Developer
Web Developer
Freelancer`
    }
  });
  console.log("✅ Курс оновлено!");
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());