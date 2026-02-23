import chalk from 'chalk';
import ora from 'ora';
import { content } from '../data/content.js';
import { printHeader, printSection, printSuccess, printBox, sleep, typeWriter } from '../utils/display.js';

export const helpCommand = async () => {
  printHeader('Available Commands');
  
  const commands = [
    ['help', 'Show this help message'],
    ['about', 'Learn about me'],
    ['skills', 'View my technical skills'],
    ['projects', 'See my featured projects'],
    ['journey', 'My CLI & DevOps journey'],
    ['why-hire-me', 'Why you should hire me'],
    ['resume', 'Open my resume'],
    ['contact', 'Get my contact info'],
    ['clear', 'Clear the screen'],
    ['exit', 'Exit the CLI']
  ];
  
  for (const [cmd, desc] of commands) {
    console.log(chalk.cyan('  ' + cmd.padEnd(15)) + chalk.white('→ ' + desc));
    await sleep(50);
  }
  
  console.log(chalk.dim.italic('\n  💡 Hint: Try some hidden commands too...\n'));
};

export const aboutCommand = async () => {
  await printSection('About Me', content.about);
};

export const skillsCommand = async () => {
  await printSection('Technical Skills', content.skills);
};

export const projectsCommand = async () => {
  await printSection('Featured Projects', content.projects);
};

export const journeyCommand = async () => {
  await printSection('My Journey', content.journey);
};

export const whyHireMeCommand = async () => {
  await printSection('Why Hire Me', content.whyHireMe);
};

export const contactCommand = async () => {
  console.log('\n' + chalk.cyan.bold('Contact Information'));
  console.log(chalk.cyan('─'.repeat(60)) + '\n');
  
  const lines = content.contact.trim().split('\n');
  for (const line of lines) {
    await typeWriter(chalk.white(line), 10);
    console.log();
    await sleep(30);
  }
  console.log();
};

export const clearCommand = () => {
  console.clear();
  printSuccess('Screen cleared!');
};

export const easterEgg = async (command) => {
  const egg = content.easterEggs[command];
  if (egg) {
    console.log(chalk.magenta.bold(`\n${egg}\n`));
    return true;
  }
  return false;
};
