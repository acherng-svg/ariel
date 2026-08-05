// A tiny placeholder script for the ariel repo.

function greet(name = "world") {
  return `Hello, ${name}! Welcome to ariel.`;
}

if (require.main === module) {
  console.log(greet());
}

module.exports = { greet };
