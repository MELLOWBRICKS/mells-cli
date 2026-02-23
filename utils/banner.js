import chalk from 'chalk';
import { sleep } from './display.js';

const bannerFrames = [
  {
    line1: '███╗   ███╗███████╗██╗     ██╗     ███████╗',
    line2: '████╗ ████║██╔════╝██║     ██║     ██╔════╝',
    line3: '██╔████╔██║█████╗  ██║     ██║     ███████╗',
    line4: '██║╚██╔╝██║██╔══╝  ██║     ██║     ╚════██║',
    line5: '██║ ╚═╝ ██║███████╗███████╗███████╗███████║',
    line6: '╚═╝     ╚═╝╚══════╝╚══════╝╚══════╝╚══════╝'
  }
];

const animatedBanner = [
  // Frame 1: Lines slide in from left
  [
    '█                                              ',
    '██                                             ',
    '███                                            ',
    '████                                           ',
    '█████                                          ',
    '██████                                         '
  ],
  // Frame 2
  [
    '███╗                                           ',
    '████╗                                          ',
    '██╔██                                          ',
    '██║╚█                                          ',
    '██║ ╚                                          ',
    '╚═╝                                            '
  ],
  // Frame 3
  [
    '███╗   ███╗                                    ',
    '████╗ ████║                                   ',
    '██╔████╔██║                                   ',
    '██║╚██╔╝██║                                   ',
    '██║ ╚═╝ ██║                                   ',
    '╚═╝     ╚═╝                                   '
  ],
  // Frame 4
  [
    '███╗   ███╗███████╗                            ',
    '████╗ ████║██╔════╝                           ',
    '██╔████╔██║█████╗                             ',
    '██║╚██╔╝██║██╔══╝                             ',
    '██║ ╚═╝ ██║███████╗                           ',
    '╚═╝     ╚═╝╚══════╝                           '
  ],
  // Frame 5
  [
    '███╗   ███╗███████╗██╗     ██╗     ███████╗  ',
    '████╗ ████║██╔════╝██║     ██║     ██╔════╝  ',
    '██╔████╔██║█████╗  ██║     ██║     ███████╗  ',
    '██║╚██╔╝██║██╔══╝  ██║     ██║     ╚════██║  ',
    '██║ ╚═╝ ██║███████╗███████╗███████╗███████║  ',
    '╚═╝     ╚═╝╚══════╝╚══════╝╚══════╝╚══════╝  '
  ]
];

export const showAnimatedBanner = async () => {
  const padding = 2;
  const paddingStr = ' '.repeat(padding);
  
  // Animate banner drawing
  for (let frame of animatedBanner) {
    console.clear();
    console.log(chalk.cyan('\n'));
    frame.forEach(line => {
      console.log(chalk.cyan(paddingStr + line));
    });
    await sleep(120);
  }
  
  // Hold final frame
  await sleep(300);
  
  console.log(chalk.cyan(`
   ${chalk.gray('━'.repeat(45))}
   
   ${chalk.white('Melbin Kuriakose')}
   ${chalk.white('DevOps Engineer')} ${chalk.dim('|')} ${chalk.white('Linux System Administrator')}
   
   ${chalk.dim('CLI v1.0.0')}
  `));
};

export const showQuietBanner = () => {
  const padding = 2;
  const paddingStr = ' '.repeat(padding);
  
  const finalFrame = [
    '███╗   ███╗███████╗██╗     ██╗     ███████╗',
    '████╗ ████║██╔════╝██║     ██║     ██╔════╝',
    '██╔████╔██║█████╗  ██║     ██║     ███████╗',
    '██║╚██╔╝██║██╔══╝  ██║     ██║     ╚════██║',
    '██║ ╚═╝ ██║███████╗███████╗███████╗███████║',
    '╚═╝     ╚═╝╚══════╝╚══════╝╚══════╝╚══════╝'
  ];
  
  console.clear();
  console.log(chalk.cyan('\n'));
  finalFrame.forEach(line => {
    console.log(chalk.cyan(paddingStr + line));
  });
  console.log(chalk.cyan(`
   ${chalk.gray('━'.repeat(45))}
   
   ${chalk.white('Melbin Kuriakose')} ${chalk.yellow('👋')}
   ${chalk.white('DevOps Engineer')} ${chalk.dim('|')} ${chalk.white('Linux System Administrator')}
   
   ${chalk.dim('CLI v1.0.0')}
  `));
};
