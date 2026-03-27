import { Module } from '@nestjs/common';
import { IngestService } from './ingest.service';
import { UtilitiesModule } from '@modules/utilities';

@Module({
  imports: [UtilitiesModule],
  providers: [IngestService],
  exports: [IngestService],
})
export class IngestModule {}
