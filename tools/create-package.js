import fs from 'fs';
import path from 'path';

const oldPackage = JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, "../package.json")));

const newPackage = {};
["name", "version", "private", "dependencies", "repository", "bugs", "main", "files", "types"].forEach(key => {
    newPackage[key] = oldPackage[key];
});

fs.writeFileSync(path.resolve(import.meta.dirname, "../build/native-injects/package.json"), JSON.stringify(newPackage, 0, 4));
