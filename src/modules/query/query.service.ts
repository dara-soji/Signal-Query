import { Injectable } from '@nestjs/common';
import { OpenAiService } from '@modules/open-ai';
import { VectorStoreService } from '@modules/utilities';
import { systemInstruction, guardedPrompt } from '@common/constants';
@Injectable()
export class QueryService {
  constructor(
    private readonly openAiService: OpenAiService,
    private readonly vectorStoreService: VectorStoreService,
  ) {}

  async query(message: string): Promise<{ message: string; response: string }> {
    try {
      // retrieve context from vector store
      const retrievedDocs = await this.vectorStoreService.search(message);


      const context = retrievedDocs.map((doc) => doc.pageContent).join('\n');

      // query openai with the augmented prompt
      const response = await this.openAiService.createResponse(
        systemInstruction,
        guardedPrompt(message, context),
      );

      return {
        message,
        response,
      };
    } catch (error) {
      throw new Error('Failed to query OpenAI');
    }
  }
}
