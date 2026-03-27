import { Test, TestingModule } from '@nestjs/testing';
import { OpenAiService } from './open-ai.service';
import OpenAI from 'openai';

describe('OpenAiService', () => {
  let service: OpenAiService;
  let openAIMock: any;

  beforeEach(async () => {
    openAIMock = {
      responses: {
        create: jest.fn().mockResolvedValue({ output_text: 'mocked response' }),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [OpenAiService, { provide: OpenAI, useValue: openAIMock }],
    }).compile();

    service = module.get<OpenAiService>(OpenAiService);

    (service as any).openai = openAIMock;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should call OpenAI and return a response', async () => {
    const result = await service.createResponse('system', 'user');
    expect(openAIMock.responses.create).toHaveBeenCalledWith({
      model: 'gpt-4o-mini',
      instructions: 'system',
      input: 'user',
      temperature: 0,
    });
    expect(result).toBe('mocked response');
  });
});
