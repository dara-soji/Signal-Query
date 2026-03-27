import { Injectable, Logger } from '@nestjs/common';
import { parse } from 'csv-parse';
import fs from 'fs';
import {
  ProcessedDocument,
  DocumentMetadata,
} from '../ingest/ingest.interface';

@Injectable()
export class CsvLoaderService {
  private readonly logger = new Logger(CsvLoaderService.name);

  private transformToSentence(record: any, type: string): string {
    switch (type) {
      case 'jobs':
        try {
          // Parse the job_post_data JSON string
          const jobData = JSON.parse(record.job_post_data);

          const title = jobData.title || 'Position';
          const company = jobData.hiringOrganization?.name || 'company';
          const location =
            jobData.jobLocation?.address?.addressLocality || 'location';
          const experience = jobData.experienceRequirements?.monthsOfExperience
            ? `${Math.round(jobData.experienceRequirements.monthsOfExperience / 12)} years of experience`
            : 'experience';
          const education = jobData.educationRequirements?.credentialCategory
            ? `a ${jobData.educationRequirements.credentialCategory}`
            : 'education';

          return `${title} position at ${company} in ${location}. The role requires ${experience} and ${education}.`;
        } catch (error) {
          this.logger.error(`Error parsing job data: ${error}`);
          return `Job position at ${record.account_url}`;
        }

      case 'accounts':
        return `${record.account_url} is a company in ${record.industry || 'unknown'} industry based in ${record.city || 'unknown'}, ${record.country || 'unknown'}. ${record.founded_year ? `Founded in ${record.founded_year},` : ''} ${record.headcount ? `it has ${record.headcount} employees` : ''}${record.headcount_growth_12m ? ` with ${(record.headcount_growth_12m * 100).toFixed(2)}% growth in the last 12 months` : ''}.`;

      case 'people':
        return `${record.title || 'Professional'} at ${record.account_url}${record.headline ? `, previously ${record.headline}` : ''}${record.summary ? `. ${record.summary}` : ''}${record.country ? ` Located in ${record.country}.` : ''}`;

      default:
        return JSON.stringify(record);
    }
  }

  async loadCsvFile(
    filePath: string,
    metadata: Partial<DocumentMetadata>,
  ): Promise<ProcessedDocument[]> {
    try {
      const fileContent = fs.readFileSync(filePath, 'utf-8');

      return new Promise((resolve, reject) => {
        parse(
          fileContent,
          {
            columns: true,
            skip_empty_lines: true,
            cast: true,
          },
          (err, records) => {
            if (err) {
              reject(err);
              return;
            }

            const documents = records.map((record: any, index: number) => ({
              pageContent: this.transformToSentence(record, metadata.type),
              metadata: {
                ...metadata,
                originalIndex: index,
              },
            }));

            resolve(documents);
          },
        );
      });
    } catch (error) {
      this.logger.error(`Failed to load CSV file ${filePath}: ${error}`);
      throw error;
    }
  }
}
