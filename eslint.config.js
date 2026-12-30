import js from "@eslint/js";

export default [
    js.configs.recommended,
    {
        languageOptions: {
            globals: {
                exports: "writable",
                global: "readonly",
                require: "readonly",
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
    }
];
