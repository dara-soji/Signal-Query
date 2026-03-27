import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { CsvLoaderService, DocumentProcessorService } from '@modules/utilities';
import { VectorStoreService } from '../utilities/vector-store.service';
import { ProcessedDocument } from './ingest.interface';

@Injectable()
export class IngestService implements OnModuleInit {
  private readonly logger = new Logger(IngestService.name);
  private isInitialized = false;

  constructor(
    private readonly csvLoader: CsvLoaderService,
    private readonly documentProcessor: DocumentProcessorService,
    private readonly vectorStore: VectorStoreService,
  ) {}

  async onModuleInit() {
    if (!this.isInitialized) {
      await this.ingestData();
      this.isInitialized = true;
    }
  }

  private async ingestData() {
    try {
      this.logger.log('Starting data ingestion...');

      const csvFiles = [
        { path: 'tech_task_jobs.csv', type: 'jobs' },
        { path: 'tech_test_accounts.csv', type: 'accounts' },
        { path: 'tech_test_people.csv', type: 'people' },
      ];

      const allDocuments: ProcessedDocument[] = [];

      for (const file of csvFiles) {
        this.logger.log(`Processing file: ${file.path}`);

        const documents = await this.csvLoader.loadCsvFile(file.path, {
          type: file.type as 'jobs' | 'accounts' | 'people',
          source: file.path,
        });

        const processedDocuments =
          this.documentProcessor.processDocuments(documents);
        allDocuments.push(...processedDocuments);
      }

      await this.vectorStore.initializeStore(allDocuments);
      this.logger.log('Data ingestion completed successfully');
    } catch (error) {
      this.logger.error('Data ingestion failed:', error);
      throw error;
    }
  }
}
