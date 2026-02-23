import open from 'open';
import chalk from 'chalk';
import { content } from '../data/content.js';
import { printError } from '../utils/display.js';

export const resumeCommand = async () => {
  console.log(chalk.cyan('\n⏳ Opening resume in browser...'));
  
  try {
    await open(content.resume.url);
    console.log(chalk.green('✔ Resume opened successfully!\n'));
  } catch (error) {
    console.log(chalk.red('✖ Failed to open resume\n'));
    printError('Could not open browser. Please visit: ' + content.resume.url);
  }
};
