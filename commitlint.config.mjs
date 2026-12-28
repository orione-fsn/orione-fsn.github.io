export default {
   extends: ['@commitlint/config-conventional'],
   rules: {
      'body-empty': [2, 'never'],
      'scope-empty': [1, 'never'],
      'scope-enum': [
         2,
         'always',
         [
            // dependency updates (Dependabot)
            'deps',
            'deps-dev'
         ]
      ]
   }
};
