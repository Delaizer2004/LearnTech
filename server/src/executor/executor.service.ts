import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { exec } from 'child_process';
import * as util from 'util';

const execPromise = util.promisify(exec);

@Injectable()
export class ExecutorService {
  
  async execute(code: string, language: string = 'javascript') {
    // Створюємо унікальне ім'я файлу
    const uniqueId = Date.now() + Math.random().toString(36).substring(7);
    const tempDir = path.join(__dirname, '..', '..', 'temp'); // Папка temp у корені проекту
    
    // Переконуємось, що папка temp існує
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir);
    }

    let fileName = '';
    let command = '';

    // Вибираємо розширення та команду залежно від мови
    if (language === 'python') {
      fileName = path.join(tempDir, `${uniqueId}.py`);
      command = `python "${fileName}"`; // Або 'python3' (залежно від твоєї системи)
    } else if (language === 'cpp') {
       // Для C++ треба спочатку скомпілювати
       const sourceFile = path.join(tempDir, `${uniqueId}.cpp`);
       const outFile = path.join(tempDir, `${uniqueId}.out`); // .exe для Windows
       
       fs.writeFileSync(sourceFile, code);
       
       // Компіляція + Запуск
       // Увага: на сервері має бути встановлений g++
       try {
           await execPromise(`g++ "${sourceFile}" -o "${outFile}"`);
           const { stdout, stderr } = await execPromise(`"${outFile}"`);
           
           // Чистимо файли
           try { fs.unlinkSync(sourceFile); fs.unlinkSync(outFile); } catch(e){}
           
           return { stdout, stderr };
       } catch (e) {
           return { stdout: '', stderr: (e as Error).message }; // Помилка компіляції
       }
    } else {
      // За замовчуванням JavaScript
      fileName = path.join(tempDir, `${uniqueId}.js`);
      command = `node "${fileName}"`;
    }

    // Записуємо файл (тільки для JS і Python, бо C++ обробили вище)
    if (language !== 'cpp') {
        fs.writeFileSync(fileName, code);
    }

    try {
      const { stdout, stderr } = await execPromise(command);
      return { stdout, stderr };
    } catch (error) {
      return { stdout: '', stderr: (error as Error).message };
    } finally {
      // Видаляємо файл після виконання (для JS/Python)
      if (language !== 'cpp' && fs.existsSync(fileName)) {
        fs.unlinkSync(fileName);
      }
    }
  }
}