#!/usr/bin/env node

import readline from 'readline';
import chalk from 'chalk';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: chalk.green('❯ ')
});

console.log('Test CLI - type commands');
rl.prompt();

rl.on('line', async (input) => {
  const cmd = input.trim();
  
  if (cmd === 'test') {
    console.log('Test output');
  } else if (cmd === 'exit') {
    console.log('Goodbye');
    rl.close();
    return;
  }
  
  rl.prompt();
});

rl.on('close', () => {
  process.exit(0);
});
