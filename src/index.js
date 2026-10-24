/**
 * Application Entry Point
 */

function main() {
  console.log('Application initialized successfully.');
}

if (require.main === module) {
  main();
}

module.exports = { main };
