export interface KatanaResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  urls: KatanaURL[];
  forms: KatanaForm[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface KatanaURL {
  url: string;
  method: string;
  statusCode: number;
  contentType?: string;
  title?: string;
  depth: number;
  timestamp: Date;
}

export interface KatanaForm {
  url: string;
  method: string;
  action: string;
  inputs: KatanaInput[];
  timestamp: Date;
}

export interface KatanaInput {
  name: string;
  type: string;
  value?: string;
}

export interface KatanaOptions {
  target: string;
  depth?: number;
  scope?: string[];
  outOfScope?: string[];
  max?: number;
  crawlDuration?: number;
  delay?: number;
  rateLimit?: number;
  headers?: string;
  proxy?: string;
  followRedirects?: boolean;
  formCrawl?: boolean;
  jsCrawl?: boolean;
  jsonCrawl?: boolean;
  noScope?: boolean;
  silent?: boolean;
  verbose?: boolean;
}

