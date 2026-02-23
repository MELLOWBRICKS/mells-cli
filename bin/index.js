#!/usr/bin/env node

import chalk from 'chalk';
import readline from 'readline';
import ora from 'ora';
import { 
  helpCommand, 
  aboutCommand, 
  skillsCommand, 
  projectsCommand, 
  journeyCommand, 
  whyHireMeCommand, 
  contactCommand, 
  clearCommand,
  easterEgg 
} from '../commands/handlers.js';
import { resumeCommand } from '../commands/resume.js';
import { printHeader, printError, sleep, typeWriter } from '../utils/display.js';
import { showAnimatedBanner, showQuietBanner } from '../utils/banner.js';

const showWelcome = async () => {
  console.clear();
  
  // Copilot style spinner
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  let i = 0;
  
  const interval = setInterval(() => {
    process.stdout.write(`\r  ${chalk.cyan(frames[i++ % frames.length])} Initializing...`);
  }, 80);
  
  await sleep(1500);
  clearInterval(interval);
  process.stdout.write('\r' + ' '.repeat(50) + '\r\n');
  
  await showAnimatedBanner();
  
  console.log(chalk.white('  Type ') + chalk.green.bold('help') + chalk.white(' to see available commands'));
  console.log(chalk.dim('  Type ') + chalk.green.bold('exit') + chalk.dim(' to quit\n'));
};

const processCommand = async (input) => {
  const command = input.trim().toLowerCase();
  
  if (!command) return true;
  
  const spinner = ora({ text: 'Processing...', color: 'cyan', spinner: 'dots' });
  
  // Command suggestions for typos
  const suggestions = {
    'skill': 'skills',
    'project': 'projects',
    'hire': 'why-hire-me',
    'quit': 'exit',
    'cls': 'clear',
    'ls': 'help',
    'info': 'about',
    'cv': 'resume'
  };
  
  if (suggestions[command]) {
    console.log(chalk.yellow(`\n💡 Did you mean "${suggestions[command]}"? Running it...\n`));
    await sleep(400);
    return await processCommand(suggestions[command]);
  }
  
  switch (command) {
    case 'help':
      await helpCommand();
      break;
    case 'about':
      await aboutCommand();
      break;
    case 'skills':
      await skillsCommand();
      break;
    case 'projects':
      await projectsCommand();
      break;
    case 'journey':
      await journeyCommand();
      break;
    case 'why-hire-me':
      await whyHireMeCommand();
      break;
    case 'resume':
      await resumeCommand();
      break;
    case 'contact':
      await contactCommand();
      break;
    case 'clear':
      clearCommand();
      break;
    case 'exit':
    case 'quit':
      spinner.start('Shutting down...');
      await sleep(600);
      spinner.succeed(chalk.green('Thank you for checking out my CLI!'));
      console.log(chalk.cyan('\n  Hope you visit my website too:'));
      console.log(chalk.white.bold('  → https://mellowbricks.co.in\n'));
      console.log(chalk.blue.italic('  "Don\'t have a good day, have a GREAT day"'));
      console.log(chalk.blue.italic('  - Free Guy\n'));
      return false;
    case 'whoami':
    case 'sudo hire-mells':
    case 'coffee':
      await easterEgg(command);
      break;
    default:
      printError(`Command not found: "${input}". Type "help" for available commands.`);
  }
  
  return true;
};

const startCLI = async () => {
  await showWelcome();
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: chalk.green.bold('❯ '),
    terminal: process.stdin.isTTY
  });
  
  let processing = false;
  
  rl.prompt();
  
  rl.on('line', async (input) => {
    if (processing) return;
    processing = true;
    
    try {
      const shouldContinue = await processCommand(input);
      
      if (shouldContinue) {
        rl.prompt();
      } else {
        rl.close();
      }
    } catch (error) {
      console.error(chalk.red('Error:'), error);
      rl.prompt();
    } finally {
      processing = false;
    }
  });
  
  rl.on('close', () => {
    process.exit(0);
  });
  
  rl.on('SIGINT', () => {
    console.log(chalk.yellow('\n\n  Use "exit" to quit gracefully.\n'));
    rl.prompt();
  });
};

startCLI().catch(error => {
  console.error(chalk.red('✖ Error starting CLI:'), error);
  process.exit(1);
});
