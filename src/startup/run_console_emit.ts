import { compose_console_phrase } from "../app/compose_console_phrase";
import { stdout_writer } from "../platform/stdout_writer";

export const run_console_emit = (): void => {
  const render_line = compose_console_phrase();
  stdout_writer(render_line);
};
