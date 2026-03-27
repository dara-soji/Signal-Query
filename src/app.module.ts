import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { QueryModule } from './modules/query/query.module';
import { ConfigModule } from '@nestjs/config';
import { IngestModule } from './modules/ingest/ingest.module';
import { UtilitiesModule } from './modules/utilities/utilities.module';

@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    QueryModule,
    IngestModule,
    UtilitiesModule,
  ],
})
export class AppModule {}
