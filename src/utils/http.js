import { AppError, isAppError } from "./errors.js";

export async function readJsonBody(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }

  const raw = Buffer.concat(chunks).toString("utf8").trim();

  if (raw.length === 0) {
    return {};
  }

  try {
    return JSON.parse(raw);
  } catch {
    throw new AppError("Request body must be valid JSON.", {
      code: "INVALID_JSON",
      status: 400
    });
  }
}

export function json(status, body, headers = {}) {
  return {
    status,
    body: JSON.stringify(body, null, 2),
    headers: {
      "content-type": "application/json; charset=utf-8",
      ...headers
    }
  };
}

export function html(status, body, headers = {}) {
  return {
    status,
    body,
    headers: {
      "content-type": "text/html; charset=utf-8",
      ...headers
    }
  };
}

export function text(status, body, headers = {}) {
  return {
    status,
    body,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      ...headers
    }
  };
}

export function sendResponse(nodeResponse, response) {
  nodeResponse.writeHead(response.status, response.headers);
  nodeResponse.end(response.body);
}

export function notFound(message = "Not found.") {
  return json(404, {
    error: {
      code: "NOT_FOUND",
      message
    }
  });
}

export function errorResponse(error) {
  if (isAppError(error)) {
    return json(error.status, {
      error: {
        code: error.code,
        message: error.message
      }
    });
  }

  return json(500, {
    error: {
      code: "INTERNAL_ERROR",
      message: "Unexpected server error."
    }
  });
}
