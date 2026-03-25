import { Resend } from "resend";
import { NextRequest, NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }

    // Send a welcome/confirmation email to the user
    await resend.emails.send({
      from: "Runova <beta@runova.app>",
      to: [email],
      subject: "You're on the Runova Beta List 🔥",
      html: `
        <div style="font-family: sans-serif; background: #0A0A0A; color: #ffffff; padding: 40px; max-width: 560px; margin: 0 auto; border-radius: 12px;">
          <img src="https://runova.app/images/runova-logo.png" alt="Runova" style="width: 64px; height: 64px; border-radius: 14px; margin-bottom: 24px;" />
          <h1 style="font-size: 36px; color: #ffffff; margin: 0 0 12px;">You're in. 🙌</h1>
          <p style="color: #aaaaaa; font-size: 16px; line-height: 1.6;">
            Thanks for signing up for Runova's private beta. We'll reach out as soon as your spot is ready.
          </p>
          <p style="color: #aaaaaa; font-size: 16px; margin-top: 32px;">Keep running. Keep posting.</p>
          <p style="color: #FF5C00; font-size: 14px; font-weight: bold; margin-top: 4px;">— The Runova Team</p>
        </div>
      `,
    });

    // Notify yourself (the app owner) about the new signup
    await resend.emails.send({
      from: "Runova Beta <beta@runova.app>",
      to: ["hello@runova.app"],
      subject: `New Beta Signup: ${email}`,
      html: `<p>New beta signup: <strong>${email}</strong></p>`,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("[Beta API Error]", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
