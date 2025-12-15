import { getToken } from "./cookies";

export async function fetchApi(path: string, method: string) {
  const token = getToken();

  const res = await fetch(process.env.NEST_API_URL + path, {
    method: `${method}`,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  return res.json();
}
