import { Body, Controller, Post } from '@nestjs/common';
import { ExecutorService } from './executor.service';

@Controller('execute')
export class ExecutorController {
  constructor(private readonly executorService: ExecutorService) {}

  @Post()
  runCode(@Body() body: { code: string; language?: string }) {
    // 1. Змінено executeCode -> execute
    // 2. Додано передачу body.language, щоб працював Python/C++
    return this.executorService.execute(body.code, body.language);
  }
}