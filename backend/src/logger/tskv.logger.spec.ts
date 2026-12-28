import { TskvLogger } from './tskv.logger';

describe('TskvLogger', () => {
  let logger: TskvLogger;

  beforeEach(() => {
    logger = new TskvLogger();
  });

  describe('log', () => {
    it('should format log message in TSKV format', () => {
      const spy = jest.spyOn(console, 'log').mockImplementation();
      logger.log('test message');

      const output = spy.mock.calls[0][0];
      expect(output).toContain('level=log');
      expect(output).toContain('message=test message');
      expect(output).toContain('time=');
      expect(output).toMatch(/time=.*\tlevel=log\tmessage=test message/);

      spy.mockRestore();
    });

    it('should properly escape TSKV special characters', () => {
      const spy = jest.spyOn(console, 'log').mockImplementation();
      logger.log('test\twith\nescape');

      const output = spy.mock.calls[0][0];
      expect(output).toContain('\\t');
      expect(output).toContain('\\n');

      spy.mockRestore();
    });
  });

  describe('error', () => {
    it('should format error message in TSKV format', () => {
      const spy = jest.spyOn(console, 'error').mockImplementation();
      logger.error('error message');

      const output = spy.mock.calls[0][0];
      expect(output).toContain('level=error');
      expect(output).toContain('message=error message');

      spy.mockRestore();
    });

    it('should include stack trace in TSKV format', () => {
      const spy = jest.spyOn(console, 'error').mockImplementation();
      logger.error('error', 'stack trace');

      const output = spy.mock.calls[0][0];
      expect(output).toContain('level=error');
      expect(output).toContain('context_');

      spy.mockRestore();
    });
  });

  describe('warn', () => {
    it('should format warning message in TSKV format', () => {
      const spy = jest.spyOn(console, 'warn').mockImplementation();
      logger.warn('warning');

      const output = spy.mock.calls[0][0];
      expect(output).toContain('level=warn');

      spy.mockRestore();
    });
  });

  describe('debug', () => {
    it('should format debug message in TSKV format', () => {
      const spy = jest.spyOn(console, 'debug').mockImplementation();
      logger.debug('debug');

      const output = spy.mock.calls[0][0];
      expect(output).toContain('level=debug');

      spy.mockRestore();
    });
  });

  describe('verbose', () => {
    it('should format verbose message in TSKV format', () => {
      const spy = jest.spyOn(console, 'log').mockImplementation();
      logger.verbose('verbose');

      const output = spy.mock.calls[0][0];
      expect(output).toContain('level=verbose');

      spy.mockRestore();
    });
  });

  describe('special characters escaping', () => {
    it('should escape equals sign', () => {
      const spy = jest.spyOn(console, 'log').mockImplementation();
      logger.log('key=value');

      const output = spy.mock.calls[0][0];
      expect(output).toContain('\\=');

      spy.mockRestore();
    });

    it('should escape backslash', () => {
      const spy = jest.spyOn(console, 'log').mockImplementation();
      logger.log('path\\to\\file');

      const output = spy.mock.calls[0][0];
      expect(output).toContain('\\\\');

      spy.mockRestore();
    });
  });
});
