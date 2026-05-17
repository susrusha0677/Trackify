import nodemailer from 'nodemailer';

const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

export const sendDeadlineReminder = async (to, userName, jobs) => {
  try {
    const transporter = createTransporter();

    const jobList = jobs.map(job => 
      `• ${job.role} at ${job.company} — Deadline: ${new Date(job.deadline).toLocaleDateString()}`
    ).join('\n');

    const mailOptions = {
      from: `"Trackify" <${process.env.EMAIL_USER}>`,
      to,
      subject: '⏰ Upcoming Application Deadlines — Trackify',
      html: `
        <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0a0f; color: #f8fafc; padding: 40px; border-radius: 12px;">
          <h1 style="color: #6366f1; font-size: 24px; margin-bottom: 8px;">⏰ Deadline Reminder</h1>
          <p style="color: #94a3b8; font-size: 16px; margin-bottom: 24px;">Hey ${userName}, you have upcoming deadlines!</p>
          
          <div style="background: #111118; padding: 24px; border-radius: 8px; border: 1px solid #1e1e2e;">
            ${jobs.map(job => `
              <div style="padding: 12px 0; border-bottom: 1px solid #1e1e2e;">
                <strong style="color: #f8fafc;">${job.role}</strong>
                <span style="color: #94a3b8;"> at ${job.company}</span>
                <br/>
                <span style="color: ${isUrgent(job.deadline) ? '#ef4444' : '#f59e0b'}; font-size: 14px;">
                  Deadline: ${new Date(job.deadline).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </span>
              </div>
            `).join('')}
          </div>
          
          <a href="${process.env.CLIENT_URL}/kanban" 
             style="display: inline-block; margin-top: 24px; background: #6366f1; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">
            View in Trackify →
          </a>
          
          <p style="color: #64748b; font-size: 12px; margin-top: 32px;">
            You're receiving this because deadline notifications are enabled in your Trackify profile.
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 Deadline reminder sent to ${to}`);
  } catch (error) {
    console.error('Email Error:', error.message);
  }
};

function isUrgent(deadline) {
  const daysLeft = (new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24);
  return daysLeft <= 3;
}
