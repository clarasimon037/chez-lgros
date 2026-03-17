import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      date,
      time,
      guests,
      occasion,
      zone,
      allergies,
      specialRequests,
    } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !date || !time || !guests) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Generate confirmation code
    const confirmationCode = `RES-${uuidv4().substring(0, 8).toUpperCase()}`;

    // Create reservation in database
    const reservation = await db.reservation.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        date,
        time,
        guests: parseInt(guests),
        occasion: occasion || null,
        zone: zone || null,
        allergies: allergies || null,
        specialRequests: specialRequests || null,
        confirmationCode,
        status: "pending",
      },
    });

    return NextResponse.json({
      success: true,
      confirmationCode: reservation.confirmationCode,
      reservation: {
        id: reservation.id,
        date: reservation.date,
        time: reservation.time,
        guests: reservation.guests,
        status: reservation.status,
      },
    });
  } catch (error) {
    console.error("Reservation error:", error);
    return NextResponse.json(
      { error: "Failed to create reservation" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const date = searchParams.get("date");

    if (!date) {
      return NextResponse.json(
        { error: "Date parameter required" },
        { status: 400 }
      );
    }

    // Get reservations for the date
    const reservations = await db.reservation.findMany({
      where: {
        date,
        status: {
          in: ["pending", "confirmed"],
        },
      },
      select: {
        time: true,
        guests: true,
      },
    });

    // Calculate available seats per time slot
    const capacityPerSlot = 30; // Approximate capacity per time slot
    const bookings: Record<string, number> = {};

    reservations.forEach((res) => {
      bookings[res.time] = (bookings[res.time] || 0) + res.guests;
    });

    const availability = Object.entries(bookings).map(([time, guests]) => ({
      time,
      availableSeats: Math.max(0, capacityPerSlot - guests),
      isFullyBooked: guests >= capacityPerSlot,
    }));

    return NextResponse.json({
      date,
      availability,
    });
  } catch (error) {
    console.error("Availability check error:", error);
    return NextResponse.json(
      { error: "Failed to check availability" },
      { status: 500 }
    );
  }
}
