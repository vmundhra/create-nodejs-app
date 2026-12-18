import { spawn } from 'node:child_process';
import { copyFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { access } from 'node:fs/promises';

const REPO = 'https://github.com/vmundhra/node-express-ts-starter.git';

const directoryExists = async (directory: string): Promise<boolean> => {
  try {
    await access(directory);
    return true;
  } catch {
    return false;
  }
};

const runCommand = (
  command: string,
  args: string[],
  cwd?: string,
): Promise<void> =>
  new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd,
      stdio: 'inherit',
      shell: false,
    });

    child.once('error', reject);

    child.once('close', (code) =>
      code === 0
        ? resolve()
        : reject(new Error(`${command} exited with code ${code}`)),
    );
  });

const hasPnpm = (): Promise<boolean> =>
  new Promise((resolve) => {
    const child = spawn('pnpm', ['--version'], {
      stdio: 'ignore',
      shell: false,
    });

    child.once('error', () => resolve(false));
    child.once('close', (code) => resolve(code === 0));
  });

const main = async (): Promise<void> => {
  const folderName = process.argv[2];

  if (
    !folderName ||
    folderName === '.' ||
    folderName === '..' ||
    folderName.includes('/') ||
    folderName.includes('\\')
  ) {
    console.error('Please specify a valid target project directory.');
    console.log('\nFor example:');
    console.log('  npx @vmundhra/create-nodejs-app my-app');
    console.log('  npm init @vmundhra/nodejs-app my-app');
    process.exitCode = 1;
    return;
  }

  const appPath = path.resolve(process.cwd(), folderName);

  if (await directoryExists(appPath)) {
    console.error(`Directory "${folderName}" already exists.`);
    process.exitCode = 1;
    return;
  }

  const usePnpm = await hasPnpm();

  let dirCreated = false;

  try {
    // Create project directory
    await mkdir(appPath);
    dirCreated = true;

    // Clone repository
    console.log(`Downloading files from ${REPO}...\n`);

    await runCommand('git', ['clone', '--depth', '1', REPO, appPath]);

    console.log('\nCloned successfully.\n');

    // Install dependencies
    console.log('Installing dependencies...\n');

    if (usePnpm) {
      await Promise.all(
        ['yarn.lock', 'package-lock.json'].map((file) =>
          rm(path.join(appPath, file), { force: true }),
        ),
      );

      await runCommand('pnpm', ['install'], appPath);
    } else {
      await Promise.all(
        ['yarn.lock', 'pnpm-lock.yaml', 'pnpm-workspace.yaml'].map((file) =>
          rm(path.join(appPath, file), { force: true }),
        ),
      );

      await runCommand('npm', ['install'], appPath);
    }

    console.log('\nDependencies installed successfully.\n');

    // Copy environment variables
    await copyFile(
      path.join(appPath, '.env.example'),
      path.join(appPath, '.env'),
    );

    console.log('Environment files copied.\n');

    // Remove Git history and unnecessary files
    await rm(path.join(appPath, '.git'), {
      recursive: true,
      force: true,
    });

    await Promise.all(
      ['CHANGELOG.md', 'CODE_OF_CONDUCT.md', 'CONTRIBUTING.md'].map((file) =>
        rm(path.join(appPath, file), { force: true }),
      ),
    );

    await rm(path.join(appPath, 'bin'), {
      recursive: true,
      force: true,
    });

    console.log('Installation is now complete!\n');

    console.log('We suggest that you start by typing:');
    console.log(`  cd ${folderName}`);
    console.log(usePnpm ? '  pnpm dev' : '  npm run dev');
    console.log();

    console.log(
      'Enjoy your production-ready Node.js app, which already supports a large number of ready-made features!',
    );
    console.log('Check README.md for more info.');
  } catch (error) {
    if (dirCreated) {
      await rm(appPath, { recursive: true, force: true });
    }

    console.error('\nInstallation failed:');
    console.error(error);

    process.exitCode = 1;
  }
};

await main();
