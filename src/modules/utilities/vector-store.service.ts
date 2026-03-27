import { Injectable, Logger } from '@nestjs/common';
import { MemoryVectorStore } from 'langchain/vectorstores/memory';
import { ProcessedDocument } from '../ingest/ingest.interface';
import { EmbeddingService } from './embedding.service';

@Injectable()
export class VectorStoreService {
  private readonly logger = new Logger(VectorStoreService.name);
  private vectorStore: MemoryVectorStore | null = null;

  constructor(private readonly embeddingService: EmbeddingService) {}

  async initializeStore(documents: ProcessedDocument[]) {
    try {
      this.vectorStore = await MemoryVectorStore.fromDocuments(
        documents,
        this.embeddingService.embeddingsModel,
      );

      // Add verification logging
      const testQuery = 'How many people work at cloudinary?';

      const results = await this.vectorStore.similaritySearch(testQuery, 1);

      this.logger.log(
        `Vector store initialized with ${documents.length} documents`,
      );

      this.logger.log(
        `Test search successful - found ${results.length} results`,
      );

      return true;
    } catch (error) {
      this.logger.error('Failed to initialize vector store:', error);
      throw error;
    }
  }

  async search(query: string, k: number = 5) {
    if (!this.vectorStore) {
      throw new Error('Vector store not initialized');
    }

    try {
      return this.vectorStore.similaritySearch(query, k);
    } catch (error) {
      this.logger.error('Search failed:', error);
      throw error;
    }
  }
}
