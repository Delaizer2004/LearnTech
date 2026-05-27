import { Body, Controller, Post } from '@nestjs/common';
import { ExecutorService } from './executor.service';

@Controller('execute')
export class ExecutorController {
  constructor(private readonly executorService: ExecutorService) {}

  @Post()
  runCode(@Body() body: { code: string; language?: string }) {
    return this.executorService.execute(body.code, body.language);
  }
}