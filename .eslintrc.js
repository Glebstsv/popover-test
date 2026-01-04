module.exports = {
  env: {
    browser: true,
    es2021: true,
    jest: true,
  },
  extends: 'airbnb-base',
  overrides: [],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: {
    'no-console': 'off',
    'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
    'no-underscore-dangle': ['error', { allow: ['_id'] }],
    'no-new': 'off',
    'class-methods-use-this': 'off',
    'max-classes-per-file': 'off',
    'import/extensions': ['error', 'ignorePackages'],
    'linebreak-style': ['error', 'unix'],
    'no-param-reassign': ['error', { props: false }],
  },
};