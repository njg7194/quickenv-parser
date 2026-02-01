/**
 * quickenv-parser - Fast .env parser with type coercion
 */

const fs = require('fs');
const path = require('path');

function parse(src) {
  const result = {};
  const lines = src.toString().split('\n');
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    
    // Remove quotes
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    
    // Type coercion
    if (value === 'true') value = true;
    else if (value === 'false') value = false;
    else if (value === 'null') value = null;
    else if (value === 'undefined') value = undefined;
    else if (!isNaN(value) && value !== '') value = Number(value);
    
    result[key] = value;
  }
  
  return result;
}

function load(filePath = '.env') {
  const resolved = path.resolve(process.cwd(), filePath);
  if (!fs.existsSync(resolved)) return {};
  const content = fs.readFileSync(resolved, 'utf8');
  const parsed = parse(content);
  Object.assign(process.env, parsed);
  return parsed;
}

function config(options = {}) {
  const filePath = options.path || '.env';
  return { parsed: load(filePath) };
}

module.exports = { parse, load, config };
