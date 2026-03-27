import {
  Controller,
  Body,
  Post,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { QueryService } from './query.service';
import { QueryDto } from './query.dto';
import { QueryDocs } from '@common/decorators';
@Controller('query')
export class QueryController {
  constructor(private readonly queryService: QueryService) {}

  /**
   * Query the database
   * @param data - The query data
   * @returns {Promise<string>} The query result
   */
  @QueryDocs()
  @Post()
  async query(
    @Body() data: QueryDto,
  ): Promise<{ message: string; response: string }> {
    try {
      const result = await this.queryService.query(data.message);

      return result;
    } catch (error) {
      throw new HttpException(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
