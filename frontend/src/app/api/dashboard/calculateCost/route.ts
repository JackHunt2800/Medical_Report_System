import { getToken } from "@/lib/cookies";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const token = await getToken();
  const body = await req.json();

  const backend = process.env.NEST_API_URL + `calc-cost/${body.patientId}`;

  const res = await fetch(backend, {
    method: "GET",
    headers: {
      authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json(data, { status: res.status });
  }

  const response = NextResponse.json({ message: "Calculate costs" });

  return response;
}
