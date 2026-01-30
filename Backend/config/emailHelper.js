import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendAppointmentEmail = async ({
  userEmail,
  userName,
  doctorEmail,
  doctorName,
  appointmentDate,
  appointmentTime,
}) => {
  try {
    // Email to User
    const userMailOptions = {
      from: `"Prescripto App" <${process.env.SMTP_USER}>`,
      to: userEmail,
      subject: 'Appointment Confirmation - Prescripto',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>Appointment Confirmed!</h2>
          <p>Hello ${userName},</p>
          <p>Your appointment has been successfully booked.</p>
          <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 10px 0;">
            <p><strong>Doctor:</strong> Dr. ${doctorName}</p>
            <p><strong>Date:</strong> ${appointmentDate}</p>
            <p><strong>Time:</strong> ${appointmentTime}</p>
          </div>
          <p>Please arrive 10 minutes early.</p>
          <p>Thank you for choosing Prescripto!</p>
        </div>
      `,
    };

    // Email to Doctor
    const doctorMailOptions = {
      from: `"Prescripto App" <${process.env.SMTP_USER}>`,
      to: doctorEmail,
      subject: 'New Appointment Booking - Prescripto',
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
          <h2>New Appointment Alert</h2>
          <p>Hello Dr. ${doctorName},</p>
          <p>You have a new appointment booking.</p>
          <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 10px 0;">
            <p><strong>Patient Name:</strong> ${userName}</p>
            <p><strong>Date:</strong> ${appointmentDate}</p>
            <p><strong>Time:</strong> ${appointmentTime}</p>
          </div>
          <p>Please check your dashboard for more details.</p>
        </div>
      `,
    };

    // Send emails
    await transporter.sendMail(userMailOptions);
    await transporter.sendMail(doctorMailOptions);

    console.log(`Appointment emails sent to ${userEmail} and ${doctorEmail}`);
    return { success: true, message: 'Emails sent successfully' };

  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, message: error.message };
  }
};
