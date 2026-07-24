export interface CommandResult<T = void> {
  success: boolean;
  data?: T;
  error?: string;
  operationId: string;
}

export interface ProjectReport {
  framework: 'react' | 'unknown';
  language: 'typescript' | 'javascript' | 'mixed';
  totalFiles: number;
  ignorableDirectories: string[];
  malformedFiles: string[];
  browserApisFound: { file: string; api: string }[];
  symlinkBoundariesCrossed: boolean;
  transparentScore: number;
}

export interface ConversionWarning {
  type: 'css-class' | 'dom-api' | 'unsupported-element' | 'unsafe-image' | 'nested-text' | 'browser-handler';
  message: string;
  line?: number;
}

export interface ConversionResult {
  success: boolean;
  sourceFile: string;
  outputFile?: string;
  warnings: ConversionWarning[];
}
