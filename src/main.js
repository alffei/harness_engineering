import { createServer } from "./server.js";

const port = Number.parseInt(process.env.PORT ?? "3000", 10);
const { server } = createServer();

server.listen(port, () => {
  console.log(
    JSON.stringify({
      level: "info",
      event: "server.started",
      details: {
        port
      }
    })
  );
});
