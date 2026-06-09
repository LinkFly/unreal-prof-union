import { execSync } from 'child_process';
import fs from 'fs';

try {
  console.log('Initializing git repository...');
  execSync('git init', { stdio: 'inherit' });
  execSync('git config user.name "Linkfly"', { stdio: 'inherit' });
  execSync('git config user.email "linkfly1@gmail.com"', { stdio: 'inherit' });
  
  console.log('Staging current files...');
  execSync('git add -A', { stdio: 'inherit' });

  console.log('Applying patch...');
  try {
    execSync('git apply unreal_input.patch', { stdio: 'inherit' });
    console.log('Patch applied successfully!');
  } catch (error: any) {
    console.warn('git apply failed, trying with --ignore-whitespace or 3way...');
    try {
      execSync('git apply --ignore-space-change --ignore-whitespace unreal_input.patch', { stdio: 'inherit' });
      console.log('Patch applied with whitespace options successfully!');
    } catch (err2: any) {
      console.error('Failed to apply patch with git apply:', err2.message);
      // Run git dry-run or debug check
      try {
        console.log('Checking patch dry-run info...');
        execSync('git apply --check unreal_input.patch', { stdio: 'inherit' });
      } catch (errCheck: any) {
        console.error('Check failed:', errCheck.message);
      }
    }
  }
} catch (e: any) {
  console.error('Unexpected error:', e.message);
}
