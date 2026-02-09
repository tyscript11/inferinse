export const stdout_writer = (line: string): void => {
  process.stdout.write(`${line}\n`);
};
