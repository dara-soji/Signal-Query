# SignalQuery

SignalQuery is an AI-powered company intelligence API for querying structured business data in plain English.

Instead of forcing users to dig through CSVs, filters, or dashboards, SignalQuery turns raw company datasets into searchable context, retrieves the most relevant records, and uses an LLM to generate grounded answers.

## What it does

- Ingests CSV-based company data
- Converts rows into human-readable, retrieval-friendly context
- Uses embeddings for semantic search over the dataset
- Answers natural-language questions about companies, people, accounts, and jobs
- Exposes the workflow through a NestJS API with Swagger docs

## Why this exists

The original fast path was to push raw data into OpenAI retrieval and query it directly. That worked as a proof of concept, but it was too slow, too token-heavy, and too unreliable for something that should feel like a product.

SignalQuery takes a more practical route:
- preprocess the data into better context
- retrieve only what matters
- keep the LLM focused on answer generation, not brute-force search

That makes the system cheaper, faster, and easier to reason about.

## Stack

- **Backend:** NestJS, TypeScript
- **LLM:** OpenAI
- **Retrieval:** LangChain + in-memory vector store
- **Docs:** Swagger
- **Data source:** CSV files

## Project structure

```text
src/
  modules/
    ingest/         # data ingestion flow
    open-ai/        # OpenAI integration
    query/          # query endpoint + orchestration
    utilities/      # CSV loading, embeddings, vector store, document processing
  common/           # shared constants, decorators, prompts
```

## Local setup

### Prerequisites
- Node.js
- npm
- OpenAI API key

### Install dependencies
```bash
npm install
```

### Environment
Create a `.env` file in the project root:

```bash
OPENAI_API_KEY=your_key_here
PORT=4000
NODE_ENV=development
```

### Data files
Place these CSV files in the project root:
- `tech_task_jobs.csv`
- `tech_test_accounts.csv`
- `tech_test_people.csv`

### Run the app
```bash
npm run start:dev
```

### Run tests
```bash
npm test
npm run test:e2e
```

## API docs
Swagger docs are available at:

```text
http://localhost:4000/docs
```

## Example request

```json
{
  "message": "How many employees does Cloudinary have?"
}
```

## Example response

```json
{
  "message": "How many employees does Cloudinary have?",
  "response": "Cloudinary has x employees with 96.18% growth in the last 12 months."
}
```

## Architecture

## 1. Ingestion
CSV records are loaded and transformed into natural-language documents.

## 2. Embedding + retrieval
The transformed documents are embedded and stored in a vector store for semantic search.

## 3. Query orchestration
A user asks a natural-language question. The system retrieves the most relevant context and passes that into the model for answer generation.

## Core services
- **CsvLoaderService** — turns raw CSV rows into readable context
- **VectorStoreService** — manages embeddings and semantic retrieval
- **OpenAiService** — handles model calls
- **QueryService** — coordinates retrieval + response generation

## Tradeoffs and current limitations
- in-memory vector storage is simple, but not ideal for larger-scale datasets
- ingestion should be moved out of the hot path for production use
- retrieval quality can improve with better chunking and ranking
- prompt grounding and output validation still need hardening

## If I were taking this further
- move ingestion to an async preprocessing pipeline
- persist embeddings in a proper vector database
- add caching for common questions and hot entities
- improve observability and retrieval diagnostics
- add stronger evaluation around answer quality and hallucination control
- expand support beyond CSV-based ingestion

## Scale direction
If this needed to support thousands or tens of thousands of companies:
- preprocess data before query time
- persist embeddings and metadata in durable storage
- add caching and indexing layers
- batch ingestion and chunking more intelligently
- separate ingestion, retrieval, and answer generation into clearer services

## Screenshot
![Test Screenshot](./testscreenshot.png)

## Notes
This project is a practical retrieval-first API, not just an LLM wrapper. The value is in turning messy company data into something a model can answer against with speed and precision.
