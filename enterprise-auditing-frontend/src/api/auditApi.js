const API_BASE_URL = "http://localhost:8080/api/v1/audit-events";


async function request(url, options = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(url, {
    ...options,

    headers: {
      "Content-Type": "application/json",

      ...(token
        ? {
            Authorization: `Bearer ${token}`,
          }
        : {}),

      ...options.headers,
    },
  });

  if (response.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");

    window.location.href = "/login";

    throw new Error("Session expired.");
  }

  if (response.status === 403) {
    throw new Error(
      "You do not have permission to perform this action."
    );
  }

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}


export async function getAuditEvents(page = 0, size = 20) {
  return request(
    `${API_BASE_URL}/paged?page=${page}&size=${size}`
  );
}


export async function searchAuditEvents({
  actorId,
  action,
  resourceType,
  resourceId,
  from,
  to,
  page = 0,
  size = 20,
} = {}) {
  const params = new URLSearchParams();

  if (actorId) params.append("actorId", actorId);
  if (action) params.append("action", action);
  if (resourceType) params.append("resourceType", resourceType);
  if (resourceId) params.append("resourceId", resourceId);
  if (from) params.append("from", from);
  if (to) params.append("to", to);

  params.append("page", page);
  params.append("size", size);

  return request(
    `${API_BASE_URL}/search?${params.toString()}`
  );
}

export async function getAuditEventById(id) {
  return request(`${API_BASE_URL}/${id}`);
}

export async function verifyAuditChain() {
  return request(`${API_BASE_URL}/verify`);
}