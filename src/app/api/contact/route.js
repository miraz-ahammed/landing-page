import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { validateContact } from "@/lib/validate";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  const doc = {
    name: body.name.trim(),
    email: body.email.trim(),
    phone: body.phone.replace(/[\s-]/g, ""),
    message: body.message.trim(),
    status: "new",
    createdAt: new Date(),
  };

  try {
    const client = await clientPromise;
    await client.db("nexora").collection("messages").insertOne(doc);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Contact save failed:", error);
    return NextResponse.json(
      { error: "Could not send your message. Please try again." },
      { status: 500 }
    );
  }
}