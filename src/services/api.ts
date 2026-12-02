// Generic API client — all requests go through this.
// Services call this with the dynamic endpoint path from config.

export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';

export interface ApiRequestOptions {
  method?: HttpMethod;
  body?: unknown;
  headers?: Record<string, string>;
  params?: Record<string, string | number>;
}

class ApiError extends Error {
  constructor(
    public status: number,
    public data: any,
    message?: string,
  ) {
    super(message || `API error ${status}`);
    this.name = 'ApiError';
  }
}

// export async function apiCall(
//   path: string,
//   options: ApiRequestOptions = {},
// ): Promise<any> {
//   const { method = 'GET', body, headers = {}, params } = options;

//   // Build URL with query params
//   let url = path;
//   if (params) {
//     const search = new URLSearchParams(
//       Object.entries(params).map(([k, v]) => [k, String(v)]),
//     ).toString();
//     url = `${url}${search ? `?${search}` : ''}`;
//   }

//   const token = localStorage.getItem('authToken');

 

//   const fetchHeaders: Record<string, string> = {
//     'Content-Type': 'application/json',
//     ...headers,
//   };

//   if (token) {
//     fetchHeaders['Authorization'] = `Bearer ${token}`;
//   }

//   const response = await fetch(url, {
//     method,
//     headers: fetchHeaders,
//     body: body && (method !== 'GET') ? JSON.stringify(body) : undefined,
//   });

//   let data: any;
//   const contentType = response.headers.get('content-type');
//   if (contentType?.includes('application/json')) {
//     data = await response.json();
//   } else {
//     data = await response.text();
//   }

//   if (!response.ok) {
//     throw new ApiError(response.status, data, data?.message || `Request failed with status ${response.status}`);
//   }

//   return data;
// }


export async function apiCall(
  path: string,
  options: ApiRequestOptions = {},
): Promise<any> {
  const { method = 'GET', body, headers = {}, params } = options;

  let url = path;

  if (params) {
    const search = new URLSearchParams(
      Object.entries(params).map(([k, v]) => [k, String(v)]),
    ).toString();

    url = `${url}${search ? `?${search}` : ''}`;
  }

  // Get the same token saved during login
  const token = localStorage.getItem('token');

  const fetchHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...headers,
  };

  // Send JWT token to backend
  if (token) {
    fetchHeaders['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    method,
    headers: fetchHeaders,
    body: body && method !== 'GET'
      ? JSON.stringify(body)
      : undefined,
  });

  let data: any;

  const contentType = response.headers.get('content-type');

  if (contentType?.includes('application/json')) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    throw new ApiError(
      response.status,
      data,
      data?.message || `Request failed with status ${response.status}`,
    );
    
  }

  return data;
}


/** Convenience wrappers */
export const get = (path: string, params?: Record<string, string | number>) =>
  apiCall(path, { method: 'GET', params });

export const post = (path: string, body?: unknown) =>
  apiCall(path, { method: 'POST', body });

export const patch = (path: string, body?: unknown) =>
  apiCall(path, { method: 'PATCH', body });

export const del = (path: string) =>
  apiCall(path, { method: 'DELETE' });
