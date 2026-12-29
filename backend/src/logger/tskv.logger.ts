import { Injectable, LoggerService } from '@nestjs/common';

@Injectable()
export class TskvLogger implements LoggerService {
  private formatMessage(level: string, message: any, ...optionalParams: any[]) {
    const timestamp = new Date().toISOString();
    const fields: { [key: string]: string } = {
      time: timestamp,
      level: level,
      message: String(message),
    };

    // Add optional parameters as additional fields
    optionalParams.forEach((param, index) => {
      if (param !== undefined && param !== null) {
        if (typeof param === 'object') {
          fields[`context_${index}`] = JSON.stringify(param);
        } else {
          fields[`context_${index}`] = String(param);
        }
      }
    });

    // Format as TSKV: key=value\tkey=value\n
    const tskvLine = Object.entries(fields)
      .map(([key, value]) => `${key}=${this.escapeTskv(value)}`)
      .join('\t');

    return tskvLine;
  }

  private escapeTskv(value: string): string {
    // Escape special characters in TSKV format
    return value
      .replace(/\\/g, '\\\\')
      .replace(/\t/g, '\\t')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r')
      .replace(/=/g, '\\=');
  }

  log(message: any, ...optionalParams: any[]) {
    console.log(this.formatMessage('log', message, ...optionalParams));
  }

  error(message: any, stack?: string, ...optionalParams: any[]) {
    console.error(
      this.formatMessage('error', message, stack, ...optionalParams),
    );
  }

  warn(message: any, ...optionalParams: any[]) {
    console.warn(this.formatMessage('warn', message, ...optionalParams));
  }

  debug(message: any, ...optionalParams: any[]) {
    console.debug(this.formatMessage('debug', message, ...optionalParams));
  }

  verbose(message: any, ...optionalParams: any[]) {
    console.log(this.formatMessage('verbose', message, ...optionalParams));
  }
}
