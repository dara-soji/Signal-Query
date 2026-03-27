import {
  Global,
  Injectable,
  Logger,
  OnModuleInit,
  Optional,
} from '@nestjs/common';
import OpenAI from 'openai';

@Global()
@Injectable()
export class OpenAiService implements OnModuleInit {
  private readonly logger = new Logger(OpenAiService.name);
  private openai: OpenAI;

  constructor(@Optional() openai?: OpenAI) {
    if (openai) {
      this.openai = openai;
    }
  }

  onModuleInit() {
    if (!this.openai) {
      this.openai = new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
    }
  }

  async createResponse(
    systemInstruction: string,
    userInput: string,
  ): Promise<string> {
    const response = await this.openai.responses.create({
      model: 'gpt-4o-mini',
      instructions: systemInstruction,
      input: userInput,
      temperature: 0,
    });

    return response.output_text;
  }
}
