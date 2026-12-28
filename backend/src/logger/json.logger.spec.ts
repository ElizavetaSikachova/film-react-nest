import { JsonLogger } from './json.logger';

describe('JsonLogger', () => {
  let logger: JsonLogger;

  beforeEach(() => {
    logger = new JsonLogger();
  });

  describe('log', () => {
    it('should format log message as JSON', () => {
      const spy = jest.spyOn(console, 'log').mockImplementation();
      logger.log('test message');

      expect(spy).toHaveBeenCalledWith(
        expect.stringContaining('"level":"log"'),
      );
      expect(spy).toHaveBeenCalledWith(
        expect.stringContaining('"message":"test message"'),
      );

      spy.mockRestore();
    });

    it('should include optional parameters', () => {
      const spy = jest.spyOn(console, 'log').mockImplementation();
      logger.log('test', 'param1', 'param2');

      const output = spy.mock.calls[0][0];
      expect(output).toContain('"level":"log"');
      expect(output).toContain('"message":"test"');
      expect(output).toContain('optionalParams');

      spy.mockRestore();
    });
  });

  describe('error', () => {
    it('should format error message as JSON', () => {
      const spy = jest.spyOn(console, 'error').mockImplementation();
      logger.error('error message');

      expect(spy).toHaveBeenCalledWith(
        expect.stringContaining('"level":"error"'),
      );

      spy.mockRestore();
    });

    it('should include stack trace', () => {
      const spy = jest.spyOn(console, 'error').mockImplementation();
      const stack = 'Error: stack trace';
      logger.error('error', stack);

      const output = spy.mock.calls[0][0];
      expect(output).toContain('"level":"error"');
      expect(output).toContain('stack');

      spy.mockRestore();
    });
  });

  describe('warn', () => {
    it('should format warning message as JSON', () => {
      const spy = jest.spyOn(console, 'warn').mockImplementation();
      logger.warn('warning message');

      expect(spy).toHaveBeenCalledWith(
        expect.stringContaining('"level":"warn"'),
      );

      spy.mockRestore();
    });
  });

  describe('debug', () => {
    it('should format debug message as JSON', () => {
      const spy = jest.spyOn(console, 'debug').mockImplementation();
      logger.debug('debug message');

      expect(spy).toHaveBeenCalledWith(
        expect.stringContaining('"level":"debug"'),
      );

      spy.mockRestore();
    });
  });

  describe('verbose', () => {
    it('should format verbose message as JSON', () => {
      const spy = jest.spyOn(console, 'log').mockImplementation();
      logger.verbose('verbose message');

      expect(spy).toHaveBeenCalledWith(
        expect.stringContaining('"level":"verbose"'),
      );

      spy.mockRestore();
    });
  });
});
