import { Module } from '@nestjs/common';
import { EmbeddingService } from './embedding.service';
import { CsvLoaderService } from './csv-loader.service';
import { DocumentProcessorService } from './document-processor.service';
import { VectorStoreService } from './vector-store.service';
@Module({
  providers: [
    EmbeddingService,
    CsvLoaderService,
    VectorStoreService,
    DocumentProcessorService,
  ],
  exports: [
    EmbeddingService,
    CsvLoaderService,
    VectorStoreService,
    DocumentProcessorService,
  ],
})
export class UtilitiesModule {}
