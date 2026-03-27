import { Injectable, Logger } from '@nestjs/common';
import { ProcessedDocument } from '../ingest/ingest.interface';

@Injectable()
export class DocumentProcessorService {
  private readonly logger = new Logger(DocumentProcessorService.name);

  /**
   * Processes documents by adding metadata and ensuring they are in the correct format
   * @param documents Array of documents to process
   * @returns Processed documents with metadata
   */
  processDocuments(documents: ProcessedDocument[]): ProcessedDocument[] {
    this.logger.log(`Processing ${documents.length} documents`);

    return documents.map((doc, index) => ({
      pageContent: doc.pageContent,
      metadata: {
        ...doc.metadata,
        documentIndex: index,
        totalDocuments: documents.length,
      },
    }));
  }
}
