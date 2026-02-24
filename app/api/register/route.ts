import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "../../../lib/prisma"; // Using the relative path to your lib folder

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, name, password } = body;

    // 1. Validate that we have all the required data
    if (!email || !name || !password) {
      return new NextResponse("Missing data", { status: 400 });
    }

    // 2. Check if a user with this email already exists in Supabase
    const existingUser = await prisma.user.findUnique({
      where: {
        email: email,
      }
    });

    if (existingUser) {
      return new NextResponse("User already exists", { status: 400 });
    }

    // 3. Hash the password securely (never save plain text passwords!)
    const hashedPassword = await bcrypt.hash(password, 12);

    // 4. Save the new user to the database
    const user = await prisma.user.create({
      data: {
        email,
        name,
        hashedPassword,
      }
    });

    // 5. Return the created user (without the password) to the frontend
    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
    });
    
  } catch (error) {
    console.error("REGISTRATION_ERROR", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}