import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { searchFiles } from '../../../src/core/file/fileSearch.js';
import { createMockConfig } from '../../testing/testUtils.js';

describe('fileSearch Windows path spec', () => {
  let rootDir: string;

  beforeEach(async () => {
    rootDir = await fs.mkdtemp(path.join(os.tmpdir(), 'repomix-explicit-path-'));
  });

  afterEach(async () => {
    await fs.rm(rootDir, { recursive: true, force: true });
  });

  it('matches an explicit nested path with Windows separators', async () => {
    if (process.platform !== 'win32') return;

    const filePath = path.join(rootDir, 'nested', 'selected.ts');
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, 'export {}\n');

    const config = createMockConfig({
      ignore: { useDefaultPatterns: false, useGitignore: false, useDotIgnore: false, customPatterns: [] },
    });
    const result = await searchFiles(rootDir, config, [filePath]);

    expect(result.filePaths).toEqual(['nested/selected.ts']);
  });
});
