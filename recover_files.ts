import { execSync } from 'child_process';
import fs from 'fs';

try {
  console.log('Running git fsck --lost-found...');
  execSync('git fsck --lost-found', { stdio: 'inherit' });
  
  const baseDir = '.git/lost-found/blob';
  if (fs.existsSync(baseDir)) {
    const files = fs.readdirSync(baseDir);
    console.log(`Found ${files.length} lost blobs:`, files);
  } else {
    console.log('No lost-found/blob directory found.');
  }
} catch (e: any) {
  console.error('fsck failed:', e.message);
}
