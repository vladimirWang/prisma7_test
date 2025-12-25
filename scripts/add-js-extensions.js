#!/usr/bin/env node

/**
 * 构建后处理脚本：为 ES 模块的相对导入路径自动添加 .js 扩展名
 */

import { readdir, readFile, writeFile, stat } from 'fs/promises';
import { join, dirname, extname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DIST_DIR = join(__dirname, '..', 'dist');

// 匹配相对导入路径的正则表达式
// 匹配: import ... from "./path" 或 import ... from "../path"
// 但不匹配已经包含扩展名的路径（如 .js, .json 等）
const IMPORT_REGEX = /from\s+['"](\.\.?\/[^'"]*?)(?<!\.js)(?<!\.json)(?<!\.mjs)(?<!\.cjs)(?<!\.ts)['"]/g;

async function processFile(filePath) {
  const content = await readFile(filePath, 'utf-8');
  let modified = false;
  
  const newContent = content.replace(IMPORT_REGEX, (match, importPath) => {
    // 跳过已经有扩展名的路径
    if (importPath.includes('.')) {
      const ext = extname(importPath);
      if (['.js', '.json', '.mjs', '.cjs', '.ts'].includes(ext)) {
        return match;
      }
    }
    
    // 跳过 node_modules 和外部包
    if (!importPath.startsWith('./') && !importPath.startsWith('../')) {
      return match;
    }
    
    modified = true;
    return match.replace(importPath, `${importPath}.js`);
  });
  
  if (modified) {
    await writeFile(filePath, newContent, 'utf-8');
    console.log(`✓ 已处理: ${filePath}`);
  }
  
  return modified;
}

async function processDirectory(dir) {
  const entries = await readdir(dir);
  
  for (const entry of entries) {
    const fullPath = join(dir, entry);
    const stats = await stat(fullPath);
    
    if (stats.isDirectory()) {
      // 跳过 node_modules
      if (entry !== 'node_modules') {
        await processDirectory(fullPath);
      }
    } else if (stats.isFile() && extname(entry) === '.js') {
      await processFile(fullPath);
    }
  }
}

async function main() {
  try {
    console.log('开始处理编译后的文件，添加 .js 扩展名...\n');
    await processDirectory(DIST_DIR);
    console.log('\n✓ 处理完成！');
  } catch (error) {
    console.error('错误:', error);
    process.exit(1);
  }
}

main();

