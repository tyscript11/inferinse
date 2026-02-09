# inferense

TypeScript rewrite of `speculative-inference-proxy` with the same current runtime behavior and a fully different internal layout. ⚙️

## what it does

- prints `Hello, Inference Proxyyy!` to stdout (behavior parity)
- uses renamed modules and reorganized folders
- follows snake_case naming in source files and symbols

## project layout

```text
src/
  app/
    compose_console_phrase.ts
  platform/
    stdout_writer.ts
  startup/
    run_console_emit.ts
  tests/
    compose_console_phrase.test.ts
  main.ts
```

## scripts

- `npm run build`: compile TypeScript
- `npm run start`: compile and run
- `npm run lint`: run ESLint
- `npm run format`: run Prettier
- `npm run test`: build then run Node tests

## notes

This rewrite intentionally changes naming conventions, formatting, and folder organization while keeping the original runtime output intact. 🚀
