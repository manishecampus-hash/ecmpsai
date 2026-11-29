import { NextRequest, NextResponse } from "next/server";
import { getUsersCollection, getLeadsCollection, ensureAuthIndexes } from "@/lib/auth/db";
import { randomUUID } from "crypto";
import { getAuthContext } from "@/lib/auth/guards";

export async function POST(req: NextRequest) {
  try {
    await ensureAuthIndexes();
    const auth = await getAuthContext(req);

    const body = await req.json();
    const {
      name,
      email,
      phone,
      coursesInterested,
      course,
      state,
      dob,
      referralCode,
      whatsappOptIn,
      advisorProfile,
      utm_source,
      utm_medium,
      utm_campaign,
      sendAdminEmail,
      source = "eCampus AI Web Signup Modal",
    } = body;

    if (!name?.trim()) {
      return NextResponse.json(
        { success: false, message: "Name is required" },
        { status: 400 }
      );
    }

    if (!phone?.trim() && !email?.trim()) {
      return NextResponse.json(
        { success: false, message: "Phone or email is required" },
        { status: 400 }
      );
    }

    const courses = Array.isArray(coursesInterested)
      ? coursesInterested
      : course
      ? [course]
      : [];

    const now = new Date();
    const trimmedName = name.trim();
    const cleanEmail = email?.trim().toLowerCase() || "";
    const cleanPhone = phone?.trim() || "";

    // 1. UPDATE 'users' COLLECTION (Single Source of Truth for Auth & Accounts)
    const users = await getUsersCollection();
    const userUpdateDoc: Record<string, any> = {
      full_name: trimmedName,
      updated_at: now,
      state: state || "",
      dob: dob || "",
      coursesInterested: courses,
      course_interested: courses,
      course: course || courses[0] || "",
      referral_code: referralCode?.trim() || "",
      whatsapp_opt_in: Boolean(whatsappOptIn),
    };
    if (cleanEmail) userUpdateDoc.email = cleanEmail;
    if (advisorProfile) userUpdateDoc.advisorProfile = advisorProfile;

    let userFilter: Record<string, any>;
    if (auth?.user?.id) {
      userFilter = { id: auth.user.id };
    } else if (cleanPhone) {
      userFilter = {
        $or: [
          { phone_e164: cleanPhone },
          { phone_e164: cleanPhone.replace(/[^\d+]/g, "") },
        ],
      };
    } else {
      userFilter = { email: cleanEmail };
    }

    await users.updateOne(userFilter, { $set: userUpdateDoc });

    // 2. LOG / UPSERT INTO 'leads' COLLECTION (Single Source of Truth for Lead Generation)
    const leads = await getLeadsCollection();
    const leadFilter = cleanPhone
      ? { phone: cleanPhone }
      : { email: cleanEmail };

    const leadData = {
      name: trimmedName,
      email: cleanEmail,
      phone: cleanPhone,
      course: course || courses[0] || "",
      coursesInterested: courses,
      state: state || "",
      dob: dob || "",
      referralCode: referralCode?.trim() || "",
      whatsappOptIn: Boolean(whatsappOptIn),
      source,
      ...(utm_source ? { utm_source } : {}),
      ...(utm_medium ? { utm_medium } : {}),
      ...(utm_campaign ? { utm_campaign } : {}),
      ...(advisorProfile ? { advisorProfile } : {}),
      updated_at: now,
    };

    const leadResult = await leads.updateOne(
      leadFilter,
      {
        $set: leadData,
        $setOnInsert: {
          id: randomUUID(),
          status: "new",
          created_at: now,
        },
      },
      { upsert: true }
    );

    // 3. SEND ADMIN EMAIL NOTIFICATION (non-blocking) when triggered from signup details CTA
    if (sendAdminEmail) {
      try {
        const token = process.env.ZEPTO_TOKEN;
        const adminEmail = process.env.ADMIN_EMAIL;
        const endpoint =
          process.env.ZEPTO_ENDPOINT || "https://api.zeptomail.in/v1.1/email";
        const fromAddress =
          process.env.ZEPTO_FROM_EMAIL || "noreply@ecampusapp.com";
        const fromName = process.env.ZEPTO_FROM_NAME || "eCampus Edu";

        if (token && adminEmail) {
          const emailData = {
            from: {
              address: fromAddress,
              name: fromName,
            },
            to: [
              {
                email_address: {
                  address: adminEmail,
                  name: "Admin",
                },
              },
            ],
            subject: `New Verified Signup Lead: ${trimmedName}${
              leadData.course ? ` (${leadData.course})` : ""
            }`,
            htmlbody: `
<div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px; max-width: 600px;">
  <h2 style="color: #dc2626; margin-top: 0;">New Verified Student Signup</h2>
  <hr style="border: 0; border-top: 1px solid #eee;" />
  <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
    <tr><td style="padding: 8px 0; color: #64748b;"><b>Name:</b></td><td>${trimmedName}</td></tr>
    <tr><td style="padding: 8px 0; color: #64748b;"><b>Email:</b></td><td>${cleanEmail || "N/A"}</td></tr>
    <tr><td style="padding: 8px 0; color: #64748b;"><b>Phone:</b></td><td>${cleanPhone || "N/A"}</td></tr>
    <tr><td style="padding: 8px 0; color: #64748b;"><b>Course Interested In:</b></td><td><b>${leadData.course || "N/A"}</b></td></tr>
    <tr><td style="padding: 8px 0; color: #64748b;"><b>State:</b></td><td>${leadData.state || "N/A"}</td></tr>
    <tr><td style="padding: 8px 0; color: #64748b;"><b>WhatsApp Opt-In:</b></td><td>${leadData.whatsappOptIn ? "Yes" : "No"}</td></tr>
    ${leadData.referralCode ? `<tr><td style="padding: 8px 0; color: #64748b;"><b>Referral Code:</b></td><td>${leadData.referralCode}</td></tr>` : ""}
    ${utm_source ? `<tr><td style="padding: 8px 0; color: #64748b;"><b>UTM Source:</b></td><td>${utm_source}</td></tr>` : ""}
    ${utm_medium ? `<tr><td style="padding: 8px 0; color: #64748b;"><b>UTM Medium:</b></td><td>${utm_medium}</td></tr>` : ""}
    ${utm_campaign ? `<tr><td style="padding: 8px 0; color: #64748b;"><b>UTM Campaign:</b></td><td>${utm_campaign}</td></tr>` : ""}
    <tr><td style="padding: 8px 0; color: #64748b;"><b>Source:</b></td><td>ECAMPUS OTP VERIFIED</td></tr>
  </table>
</div>
`,
          };

          const mailRes = await fetch(endpoint, {
            method: "POST",
            headers: {
              Authorization: `Zoho-enczapikey ${token}`,
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(emailData),
          });

          if (!mailRes.ok) {
            const errBody = await mailRes.text().catch(() => "");
            console.error("ZeptoMail admin notification error:", mailRes.status, errBody);
          }
        } else {
          console.warn("ZEPTO_TOKEN or ADMIN_EMAIL missing, skipping admin email.");
        }
      } catch (mailErr) {
        console.error("Failed to send admin email notification:", mailErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: "User profile updated and lead captured successfully.",
      user: {
        ...leadData,
        leadId: leadResult.upsertedId,
      },
    });
  } catch (error: any) {
    console.error("Error in /api/auth/register-details:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to save registration details",
      },
      { status: 500 }
    );
  }
}
