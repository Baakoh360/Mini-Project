const fs = require('fs');
const path = require('path');

function scanDirectory(dirPath, prefix = '', maxDepth = 4, currentDepth = 0) {
    if (currentDepth >= maxDepth) return '';

    let result = '';

    try {
        const items = fs.readdirSync(dirPath).sort();

        items.forEach((item, index) => {
            // Skip node_modules, .git, and other common ignored directories
            if (item.startsWith('.') && !item.includes('expo') ||
                item === 'node_modules' ||
                item === '.git' ||
                item === 'dist' ||
                item === 'build') {
                return;
            }

            const itemPath = path.join(dirPath, item);
            const isLast = index === items.filter(i =>
                !(i.startsWith('.') && !i.includes('expo')) &&
                i !== 'node_modules' &&
                i !== '.git' &&
                i !== 'dist' &&
                i !== 'build'
            ).length - 1;

            const connector = isLast ? '└── ' : '├── ';
            const newPrefix = isLast ? '    ' : '│   ';

            try {
                const stats = fs.statSync(itemPath);

                if (stats.isDirectory()) {
                    result += `${prefix}${connector}${item}/\n`;
                    result += scanDirectory(itemPath, prefix + newPrefix, maxDepth, currentDepth + 1);
                } else if (item.endsWith('.tsx') || item.endsWith('.ts') || item.endsWith('.js') || item.endsWith('.jsx')) {
                    result += `${prefix}${connector}${item}\n`;
                }
            } catch (err) {
                // Skip files/directories we can't access
            }
        });
    } catch (err) {
        result += `${prefix}Error reading directory: ${err.message}\n`;
    }

    return result;
}

// Start scanning from current directory
console.log('Project Directory Structure:');
console.log('============================\n');

// Focus on the app directory if it exists, otherwise scan from root
const appDir = path.join(process.cwd(), 'app');
const srcDir = path.join(process.cwd(), 'src');

if (fs.existsSync(appDir)) {
    console.log('app/');
    console.log(scanDirectory(appDir));
} else if (fs.existsSync(srcDir)) {
    console.log('src/');
    console.log(scanDirectory(srcDir));
} else {
    console.log('Project Root:');
    console.log(scanDirectory(process.cwd()));
}

// Also show package.json info if available
try {
    const packageJson = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'package.json'), 'utf8'));
    console.log('\nProject Info:');
    console.log('=============');
    console.log(`Name: ${packageJson.name || 'N/A'}`);
    console.log(`Version: ${packageJson.version || 'N/A'}`);

    if (packageJson.dependencies) {
        console.log('\nKey Dependencies:');
        const keyDeps = ['expo', 'expo-router', 'react-native', '@expo/vector-icons'];
        keyDeps.forEach(dep => {
            if (packageJson.dependencies[dep]) {
                console.log(`  ${dep}: ${packageJson.dependencies[dep]}`);
            }
        });
    }
} catch (err) {
    console.log('\nCould not read package.json');
}