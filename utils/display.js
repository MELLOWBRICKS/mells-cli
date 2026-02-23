import chalk from 'chalk';
import ora from 'ora';

export const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const typeWriter = async (text, delay = 15) => {
  for (const char of text) {
    process.stdout.write(char);
    await sleep(delay);
  }
};

export const printHeader = (text) => {
  console.log('\n' + chalk.cyan.bold('═'.repeat(60)));
  console.log(chalk.cyan.bold(`  ${text}`));
  console.log(chalk.cyan.bold('═'.repeat(60)) + '\n');
};

export const printSection = async (title, content) => {
  console.log('\n' + chalk.cyan.bold(title));
  console.log(chalk.cyan('─'.repeat(60)) + '\n');
  
  const lines = content.trim().split('\n');
  for (const line of lines) {
    await typeWriter(chalk.white(line), 10);
    console.log();
    await sleep(30);
  }
  console.log();
};

export const printError = (message) => {
  console.log(chalk.red.bold(`\n✖ ${message}\n`));
};

export const printSuccess = (message) => {
  console.log(chalk.green.bold(`\n✔ ${message}\n`));
};

export const printBox = (lines) => {
  const maxLen = Math.max(...lines.map(l => l.length));
  const width = maxLen + 4;
  
  console.log(chalk.cyan('┌' + '─'.repeat(width) + '┐'));
  lines.forEach(line => {
    const padding = ' '.repeat(width - line.length - 2);
    console.log(chalk.cyan('│ ') + chalk.white(line) + padding + chalk.cyan(' │'));
  });
  console.log(chalk.cyan('└' + '─'.repeat(width) + '┘'));
};
