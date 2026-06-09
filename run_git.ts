import { execSync } from 'child_process';
try {
  console.log('Git version:', execSync('git --version', { encoding: 'utf8' }).trim());
} catch (e: any) {
  console.error('Error running git:', e.message);
}
