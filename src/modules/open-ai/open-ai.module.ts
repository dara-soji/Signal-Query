import { Module } from '@nestjs/common';
import { OpenAiService } from './open-ai.service';
import { IngestModule } from '@modules/ingest/ingest.module';
@Module({
  imports: [IngestModule],
  providers: [OpenAiService],
  exports: [OpenAiService],
})
export class OpenAiModule {}
