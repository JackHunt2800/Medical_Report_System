import { getToken } from "@/lib/cookies";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const token = await getToken();

  const backend = process.env.NEST_API_URL + "/users/all";

  const res = await fetch(backend, {
    method: "GET",
    headers: {
      authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json(data, { status: res.status });
  }

  return NextResponse.json(data);
}
