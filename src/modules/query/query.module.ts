import { Module } from '@nestjs/common';
import { QueryService } from '@modules/query/query.service';
import { QueryController } from './query.controller';
import { OpenAiModule } from '@modules/open-ai/open-ai.module';
import { IngestModule } from '@modules/ingest/ingest.module';
import { UtilitiesModule } from '@modules/utilities';
@Module({
  imports: [IngestModule, OpenAiModule, UtilitiesModule],
  providers: [QueryService],
  exports: [QueryService],
  controllers: [QueryController],
})
export class QueryModule {}
