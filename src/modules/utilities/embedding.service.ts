import { Injectable, Logger } from '@nestjs/common';
import { OpenAIEmbeddings } from '@langchain/openai';
import { ProcessedDocument } from '../ingest/ingest.interface';
@Injectable()
export class EmbeddingService {
  private readonly logger = new Logger(EmbeddingService.name);
  public readonly embeddingsModel: OpenAIEmbeddings;

  constructor() {
    this.embeddingsModel = new OpenAIEmbeddings({
      model: 'text-embedding-3-large',
    });
  }

  async generateEmbeddings(documents: ProcessedDocument[]): Promise<
    Array<{
      document: ProcessedDocument;
      embedding: number[];
    }>
  > {
    try {
      // running in parallel
      const embeddings = await Promise.all(
        documents.map(async (doc) => ({
          document: doc,
          embedding: await this.embeddingsModel.embedQuery(doc.pageContent),
        })),
      );

      this.logger.log(`Generated embeddings for ${documents.length} documents`);
      return embeddings;
    } catch (error) {
      this.logger.error('Failed to generate embeddings:', error);
      throw error;
    }
  }
}
