import { Test, TestingModule } from '@nestjs/testing';
import { IngestService } from './ingest.service';
import {
  CsvLoaderService,
  DocumentProcessorService,
  VectorStoreService,
} from '@modules/utilities';

describe('IngestService', () => {
  let service: IngestService;
  let csvLoader: CsvLoaderService;
  let documentProcessor: DocumentProcessorService;
  let vectorStore: VectorStoreService;

  const mockCsvLoader = {
    loadCsvFile: jest.fn().mockResolvedValue([{ mock: 'doc' }]),
  };

  const mockDocumentProcessor = {
    processDocuments: jest.fn().mockReturnValue([{ processed: 'doc' }]),
  };

  const mockVectorStore = {
    initializeStore: jest.fn().mockResolvedValue(true),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IngestService,
        { provide: CsvLoaderService, useValue: mockCsvLoader },
        { provide: DocumentProcessorService, useValue: mockDocumentProcessor },
        { provide: VectorStoreService, useValue: mockVectorStore },
      ],
    }).compile();

    service = module.get<IngestService>(IngestService);
    csvLoader = module.get<CsvLoaderService>(CsvLoaderService);
    documentProcessor = module.get<DocumentProcessorService>(
      DocumentProcessorService,
    );
    vectorStore = module.get<VectorStoreService>(VectorStoreService);

    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.clearAllMocks();
    (service as any).isInitialized = false;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call ingestData on module init', async () => {
    const ingestDataSpy = jest.spyOn<any, any>(service, 'ingestData');
    await service.onModuleInit();
    expect(ingestDataSpy).toHaveBeenCalled();
  });

  it('should not call ingestData again if already initialized', async () => {
    const ingestDataSpy = jest.spyOn<any, any>(service, 'ingestData');
    (service as any).isInitialized = true;
    await service.onModuleInit();
    expect(ingestDataSpy).not.toHaveBeenCalled();
  });

  it('should process all CSV files and initialize the vector store', async () => {
    await (service as any).ingestData();

    expect(csvLoader.loadCsvFile).toHaveBeenCalledTimes(3);
    expect(documentProcessor.processDocuments).toHaveBeenCalledTimes(3);
    expect(vectorStore.initializeStore).toHaveBeenCalledTimes(1);
  });

  it('should log and throw if an error occurs during ingestion', async () => {
    (csvLoader.loadCsvFile as jest.Mock).mockRejectedValueOnce(
      new Error('fail'),
    );
    await expect((service as any).ingestData()).rejects.toThrow('fail');
  });
});
