# quickenv-parser

Fast and lightweight .env file parser with automatic type coercion.

## Installation

```bash
npm install quickenv-parser
```

## Usage

```javascript
const { load, parse, config } = require('quickenv-parser');

// Load .env file into process.env
load();

// Or with custom path
load('.env.local');

// Parse string directly
const env = parse(`
PORT=3000
DEBUG=true
API_KEY="secret"
`);
// { PORT: 3000, DEBUG: true, API_KEY: 'secret' }

// dotenv-compatible API
const { parsed } = config();
```

## Features

- ⚡ Zero dependencies
- 🔄 Automatic type coercion (numbers, booleans, null)
- 📝 TypeScript support
- 🔧 dotenv-compatible API

## License

MIT
