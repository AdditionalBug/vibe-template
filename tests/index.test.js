/**
 * Automated Unit Test Suite
 */

const { main } = require('../src/index');

describe('Application Initializer', () => {
  it('should initialize without throwing errors', () => {
    expect(() => main()).not.toThrow();
  });
});
