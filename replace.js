const fs = require('fs');

const files = [
  './src/app/pages/RoomDetail.tsx',
  './src/app/pages/Analytics.tsx',
  './src/app/pages/AdminSettings.tsx'
];

const replacements = {
  'bg-white': 'bg-white dark:bg-[#141414]',
  'bg-slate-50': 'bg-slate-50 dark:bg-[#1f1f1f]',
  'bg-slate-100': 'bg-slate-100 dark:bg-[#292929]',
  'bg-slate-200': 'bg-slate-200 dark:bg-[#3d3d3d]',
  'bg-slate-900': 'bg-slate-900 dark:bg-white',
  
  'text-slate-900': 'text-slate-900 dark:text-white',
  'text-slate-800': 'text-slate-800 dark:text-slate-200',
  'text-slate-700': 'text-slate-700 dark:text-slate-300',
  'text-slate-600': 'text-slate-600 dark:text-slate-400',
  'text-slate-500': 'text-slate-500 dark:text-[#a3a3a3]',
  'text-slate-400': 'text-slate-400 dark:text-[#525252]',
  'text-slate-300': 'text-slate-300 dark:text-[#3d3d3d]',
  
  'border-slate-300': 'border-slate-300 dark:border-[#525252]',
  'border-slate-200': 'border-slate-200 dark:border-[#3d3d3d]',
  'border-slate-100': 'border-slate-100 dark:border-[#292929]',
  
  'hover:bg-slate-50': 'hover:bg-slate-50 dark:hover:bg-[#1f1f1f]',
  'hover:bg-slate-100': 'hover:bg-slate-100 dark:hover:bg-[#292929]',
  'hover:bg-slate-200': 'hover:bg-slate-200 dark:hover:bg-[#3d3d3d]',
  
  'hover:text-slate-900': 'hover:text-slate-900 dark:hover:text-white',
  'hover:text-slate-600': 'hover:text-slate-600 dark:hover:text-slate-300',
};

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  
  for (const [search, replace] of Object.entries(replacements)) {
    content = content.split(search).join(replace);
  }

  // Deduplicate in case of multiple runs
  content = content.replace(/dark:bg-\[#141414\] dark:bg-\[#141414\]/g, 'dark:bg-[#141414]');
  content = content.replace(/dark:text-white dark:text-white/g, 'dark:text-white');
  content = content.replace(/dark:bg-\[#1f1f1f\] dark:bg-\[#1f1f1f\]/g, 'dark:bg-[#1f1f1f]');
  content = content.replace(/dark:border-\[#3d3d3d\] dark:border-\[#3d3d3d\]/g, 'dark:border-[#3d3d3d]');
  
  // Fix text-white on dark backgrounds
  content = content.replace(/bg-slate-900 dark:bg-white text-white/g, 'bg-slate-900 dark:bg-white text-white dark:text-[#141414]');
  content = content.replace(/bg-slate-900\/40/g, 'bg-slate-900/40 dark:bg-[#141414]/80'); // Fix for radix overlay

  fs.writeFileSync(file, content);
  console.log('Updated ' + file);
}
