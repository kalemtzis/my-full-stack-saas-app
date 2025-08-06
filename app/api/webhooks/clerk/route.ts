import { createUser, deleteUser, updateUser } from "@/lib/userActions";
import { verifyWebhook } from "@clerk/nextjs/webhooks";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const event = await verifyWebhook(req, {
      signingSecret: process.env.CLERK_WEBHOOK_SIGNING_SECRET,
    });

    if (!process.env.CLERK_WEBHOOK_SIGNING_SECRET) {
      return new NextResponse("CLERCK WEBHOOK SECRET not configured", {
        status: 500,
      });
    }

    const { type, data } = event;

    if (type === "user.created") {
      const {
        id,
        email_addresses,
        image_url,
        first_name,
        last_name,
        username,
      } = data;

      const newUser = await createUser({
        clerkId: id,
        email: email_addresses[0].email_address,
        username: username!,
        firstName: first_name,
        lastName: last_name!,
        photo: image_url,
      });

      return NextResponse.json({ message: "OK", user: newUser });
    }

    if (type === "user.updated") {
      const { id, first_name, last_name, username, image_url } = data;

      const user = await updateUser(id, {
        firstName: first_name!,
        lastName: last_name!,
        photo: image_url!,
        username: username!,
      });
      
      return NextResponse.json({ message: "OK", user: user });
    }

    if (type === "user.deleted") {
      const user = await deleteUser(data.id!);

      return NextResponse.json({ message: "OK", user: user });
    }

    return new NextResponse("Webhook recieved", { status: 200 });
  } catch (error) {
    console.error("Error verifying webhook", error);
    return new NextResponse("Error verifying webhook", { status: 500 });
  }
};
