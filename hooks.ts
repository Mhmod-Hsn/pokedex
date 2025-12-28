import { useCallback, useEffect, useState } from "react";

export const useFetch = <T>(url: string) => {
	const [data, setData] = useState<T>();
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<Error | null>(null);

	const fetchData = useCallback(async () => {
		setLoading(true);
		try {
			const response = await fetch(url);
			const data = await response.json();
			setData(data);
			setLoading(false);
		} catch (error: unknown) {
			console.log("🚀 ~ useFetch ~ error:", error)
			setError(error as Error);
			setLoading(false);
		}
	}, [url]);

	useEffect(() => {
		fetchData();
	}, [fetchData]);

	return { data, isLoading: loading, error, fetchData };
};
