# inferinse

  to-first-token and improve end-to-end latency. ⚡
  ## what this repo does

  - coordinates speculative decoding across a fast draft path and a stronger target model
  - validates candidate tokens and streams accepted output to clients in real time
  - provides an inference gateway foundation focused on throughput, low latency, and clean orchestration

  ## architecture at a glance

  1. Draft generation: a smaller and faster model proposes candidate tokens.
  2. Verification: a stronger model validates candidates in batched steps.
  3. Proxy orchestration: gateway logic handles acceptance, rejection, and token repair flow.
  4. Streaming response: validated tokens are emitted to clients as they are confirmed.

  ## scripts

  - npm run build: compile TypeScript sources
  - npm run start: build and run the gateway entrypoint
  - npm run lint: run ESLint checks
  - npm run format: apply Prettier formatting
  - npm run test: run compiled test suite

  ## focus

  - faster TTFT and smoother token streaming 🚀
  - scalable middleware orchestration
  - clean developer workflows for validation and iteration
