export interface ProcessedDocument {
  pageContent: string;
  metadata: DocumentMetadata;
}

export interface DocumentMetadata {
  type: 'jobs' | 'accounts' | 'people';
  source: string;
  chunkIndex?: number;
  totalChunks?: number;
  chunkStart?: number;
  chunkEnd?: number;
  batchId?: string;
  originalIndex?: number;
}
