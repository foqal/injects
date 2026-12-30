import {registerHooks} from "node:module";

registerHooks({
    resolve: (specifier, context, nextResolve) => {
        const isExtensionlessSource = /^\.\/[a-z-]+$/.test(specifier) && context.parentURL?.includes("/src/");
        return nextResolve(isExtensionlessSource ? `${specifier}.js` : specifier, context);
    }
});
