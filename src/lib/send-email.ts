import { createServerFn } from "@tanstack/react-start";
import nodemailer from "nodemailer";

export const sendContactEmail = createServerFn({ method: "POST" })
  .validator(
    (data: {
      name: string;
      business: string;
      mobile: string;
      email: string;
      type: string;
      message?: string;
    }) => data,
  )
  .handler(async ({ data }) => {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "abirami.abilawfirm@gmail.com",
        pass: "lirksdankwtmfntd", // spaces removed for clean SMTP auth password string
      },
    });

    const mailOptions = {
      from: `"ABI Business Legal" <abirami.abilawfirm@gmail.com>`,
      to: "abirami.abilawfirm@gmail.com",
      subject: `New Client Enquiry: ${data.business} (${data.name})`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; max-width: 600px; border: 1px solid #e0e0e0; border-radius: 16px; padding: 32px; color: #1a2342; background-color: #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.03);">
          <div style="text-align: center; border-bottom: 2px solid #c19e5d; padding-bottom: 20px; margin-bottom: 24px;">
            <span style="font-size: 24px; font-weight: bold; color: #1a2342; letter-spacing: -0.5px;">ABI Business Legal</span>
            <div style="font-size: 11px; text-transform: uppercase; tracking: 0.15em; color: #c19e5d; font-weight: 600; margin-top: 4px;">Commercial Legal Services</div>
          </div>
          
          <h2 style="color: #1a2342; font-size: 20px; margin-top: 0; font-weight: 600;">New Consultation Request</h2>
          <p style="color: #555555; font-size: 14px; margin-bottom: 24px;">A new form submission has been received from the ABI Business Legal website. Details below:</p>
          
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 24px;">
            <tr style="border-bottom: 1px solid #f0f0f0;">
              <td style="padding: 10px 0; font-weight: 600; width: 160px; color: #777777;">Client Full Name:</td>
              <td style="padding: 10px 0; color: #1a2342; font-weight: 500;">${data.name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f0f0f0;">
              <td style="padding: 10px 0; font-weight: 600; color: #777777;">Business Name:</td>
              <td style="padding: 10px 0; color: #1a2342; font-weight: 500;">${data.business}</td>
            </tr>
            <tr style="border-bottom: 1px solid #f0f0f0;">
              <td style="padding: 10px 0; font-weight: 600; color: #777777;">Mobile Number:</td>
              <td style="padding: 10px 0; color: #1a2342; font-weight: 500;">
                <a href="tel:${data.mobile.replace(/\s+/g, "")}" style="color: #1a2342; text-decoration: none;">${data.mobile}</a>
              </td>
            </tr>
            <tr style="border-bottom: 1px solid #f0f0f0;">
              <td style="padding: 10px 0; font-weight: 600; color: #777777;">Email Address:</td>
              <td style="padding: 10px 0; color: #c19e5d; font-weight: 500;">
                <a href="mailto:${data.email}" style="color: #c19e5d; text-decoration: none;">${data.email}</a>
              </td>
            </tr>
            <tr style="border-bottom: 1px solid #f0f0f0;">
              <td style="padding: 10px 0; font-weight: 600; color: #777777;">Business Type:</td>
              <td style="padding: 10px 0; color: #1a2342; font-weight: 500;">${data.type}</td>
            </tr>
          </table>
          
          ${data.message ? `
            <div style="margin-top: 24px; padding: 20px; background-color: #f7f9fc; border-left: 4px solid #c19e5d; border-radius: 8px;">
              <h4 style="margin: 0 0 8px 0; color: #1a2342; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Message from Client:</h4>
              <p style="margin: 0; color: #333333; font-size: 14px; white-space: pre-wrap;">${data.message}</p>
            </div>
          ` : ""}
          
          <div style="margin-top: 36px; padding-top: 20px; border-top: 1px solid #e8e8e8; text-align: center;">
            <p style="font-size: 11px; color: #999999; margin: 0;">
              This email was automatically generated and sent via ABI Business Legal secure SMTP integration.
            </p>
          </div>
        </div>
      `,
    };

    try {
      await transporter.sendMail(mailOptions);
      return { success: true };
    } catch (error) {
      console.error("Error sending email:", error);
      throw new Error("Failed to send email");
    }
  });
