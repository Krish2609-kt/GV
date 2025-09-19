export type ParseErrorCode =
  | 'NOT_PDF'
  | 'MULTIPLE_FILES'
  | 'ENCRYPTED'
  | 'NO_TEXT'
  | 'CORRUPT'
  | 'TOO_LARGE'
  | 'UNKNOWN';

export type ParseError = {
  code: ParseErrorCode;
  message: string;
};

export type ExtractedResume = {
  filename: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  skills: string[];
  meta: {
    allEmails: string[];
    allPhones: string[];
    textLength: number;
    pages: number;
  };
};
