import { getToken } from "@/lib/cookies";
import { NextResponse } from "next/server";

export async function DELETE(req: Request) {
  const token = await getToken();
  const body = await req.json();

  const backend = process.env.NEST_API_URL + `/users/remove/${body._id}`;

  const res = await fetch(backend, {
    method: "DELETE",
    headers: {
      authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json(data, { status: res.status });
  }

  const response = NextResponse.json({ message: "Deleted user" });

  return response;
}
