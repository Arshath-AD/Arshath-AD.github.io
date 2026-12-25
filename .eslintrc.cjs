module.exports = {
    root: true,
    env: {
        browser: true,
        es2022: true,
    },
    extends: ['eslint:recommended'],
    parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
            jsx: true,
        },
    },
    ignorePatterns: ['dist', 'node_modules'],
    rules: {
        // ESLint 8 core does not track JSX tag usage without eslint-plugin-react.
        // Narrowly ignore PascalCase component/namespace identifiers and Framer Motion's `motion`
        // while keeping `no-unused-vars` active for all other variables, imports, and arguments.
        'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z]|^motion$', argsIgnorePattern: '^_' }],
    },
    overrides: [
        {
            files: ['vite.config.js', '.eslintrc.cjs'],
            env: {
                node: true,
            },
        },
    ],
};
