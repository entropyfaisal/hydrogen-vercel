const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://54.70.114.98:8005";

export interface FetchOptions extends Omit<RequestInit, "body"> {
	json?: Record<string, any>;
}

export async function fetcher<T>(
	endpoint: string,
	{ json, headers, ...options }: FetchOptions = {},
): Promise<T> {
	const config: RequestInit = {
		headers: {
			"Content-Type": "application/json",
			...(headers || {}),
		},
		...options,
	};

	if (json) {
		config.body = JSON.stringify(json);
	}

	const response = await fetch(`${BASE_URL}${endpoint}`, config);

	if (!response.ok) {
		const errorData = await response.json().catch(() => ({}));
		const error = new Error(
			errorData.detail || response.statusText || "Request failed",
		);
		(error as any).status = response.status;
		throw error;
	}

	return response.json() as Promise<T>;
}
