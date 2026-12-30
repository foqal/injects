const js = require("@eslint/js");

module.exports = [
    js.configs.recommended,
    {
        languageOptions: {
            sourceType: "commonjs",
            globals: {
                __dirname: "readonly",
                global: "readonly",
                window: "readonly"
            }
        },
        rules: {
            "no-console": "warn",
            "no-var": "warn",
            "semi": ["warn", "always"],
            "no-unused-vars": "warn",
            "no-alert": "warn",
            "prefer-const": "warn"
        }
    },
    {
        files: ["test/**/*.js"],
        languageOptions: {
            sourceType: "module"
        }
    }
];
