const mailTemplate = {
  register: (name) => `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Welcome to SleekMind</title>
          <style type="text/css">
              body, table, td, a {
                  -webkit-text-size-adjust: 100%;
                  -ms-text-size-adjust: 100%;
              }
          </style>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f4f7f9; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333333;">

          <div style="width: 100%; background-color: #f4f7f9; padding: 40px 15px; box-sizing: border-box;">

              <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.03);">

                  <!-- Brand Header -->
                  <div style="background-color: #111827; padding: 25px 30px;">
                      <table width="100%" border="0" cellspacing="0" cellpadding="0">
                          <tr>
                              <td align="left" valign="middle">
                                  <h1 style="margin: 0; color: #ffffff; font-size: 26px; font-weight: 700; letter-spacing: 0.5px;">
                                      Sleek<span style="color: #3b82f6;">Mind</span>
                                  </h1>
                              </td>
                              <td align="right" valign="middle">
                                  <img src="https://cdn.postimage.me/2026/08/26/brain-circuit-1.png"
                                      alt="SleekMind Logo"
                                      width="80"
                                      style="display: block; max-width: 80px; height: auto; border: 0;" />
                              </td>
                          </tr>
                      </table>
                  </div>

                  <!-- Email Body -->
                  <div style="padding: 40px 30px; text-align: left;">

                      <h2 style="margin: 0 0 20px 0; color: #111827; font-size: 24px; font-weight: 700; text-align: center;">
                          Welcome to SleekMind! 🚀
                      </h2>

                      <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 20px 0;">
                          Hi ${name},
                      </p>

                      <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 24px 0;">
                          We're excited to have you on board! SleekMind brings your projects, teammates, and AI assistance together in one place. Create projects, invite collaborators, communicate with your team in real time, and turn your ideas into code with the power of AI.
                      </p>

                      <!-- Call to Action -->
                      <div style="text-align: center; margin: 35px 0;">
                          <a href="https://sleekmind.vercel.app"
                            style="background-color: #3b82f6; color: #ffffff; padding: 14px 32px; text-decoration: none; font-size: 16px; font-weight: 600; border-radius: 6px; display: inline-block;">
                              Start Your First Project
                          </a>
                      </div>

                      <!-- Quick Start Guide -->
                      <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 20px; margin-bottom: 30px;">

                          <h3 style="margin: 0 0 12px 0; font-size: 16px; color: #111827; font-weight: 600;">
                              What can you do with SleekMind?
                          </h3>

                          <ul style="margin: 0; padding-left: 20px; color: #4b5563; font-size: 15px; line-height: 1.6;">

                              <li style="margin-bottom: 10px;">
                                  <strong>Create Projects:</strong> Set up your projects and organize your development workspace in one place.
                              </li>

                              <li style="margin-bottom: 10px;">
                                  <strong>Collaborate with Your Team:</strong> Invite collaborators and work together on the same project.
                              </li>

                              <li style="margin-bottom: 10px;">
                                  <strong>Real-Time Team Chat:</strong> Communicate instantly with project members through dedicated project chats.
                              </li>

                              <li style="margin-bottom: 10px;">
                                  <strong>AI-Powered Chat Assistant:</strong> Get AI assistance directly inside your project conversations whenever you need help.
                              </li>

                              <li style="margin-bottom: 0;">
                                  <strong>AI Code Generation:</strong> Describe what you want to build and let your AI assistant help generate code files for your project.
                              </li>

                          </ul>
                      </div>

                      <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 24px 0;">
                          Whether you're building something on your own or working with a team, SleekMind helps you collaborate, communicate, and build smarter. Create your first project and bring your ideas to life!
                      </p>

                      <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0;">
                          Happy Building,<br>
                          <strong style="color: #111827;">The SleekMind Team</strong>
                      </p>

                  </div>

                  <!-- Footer -->
                  <div style="background-color: #f9fafb; padding: 24px; text-align: center; font-size: 13px; line-height: 1.5; color: #9ca3af; border-top: 1px solid #f3f4f6;">

                      <p style="margin: 0 0 10px 0;">
                          &copy; 2026 SleekMind. All rights reserved.
                      </p>

                      <p style="margin: 0;">
                          Need help? Contact our
                          <a href="mailto:support@sleekmind.com" style="color: #3b82f6; text-decoration: none;">
                              Support Team
                          </a>.
                      </p>

                  </div>

              </div>
          </div>
      </body>
      </html>`,

  login: (name) => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome Back to SleekMind</title>
        <style type="text/css">
            body, table, td, a {
                -webkit-text-size-adjust: 100%;
                -ms-text-size-adjust: 100%;
            }
        </style>
    </head>

    <body style="margin: 0; padding: 0; background-color: #f4f7f9; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333333;">

        <!-- Wrapper -->
        <div style="width: 100%; background-color: #f4f7f9; padding: 40px 15px; box-sizing: border-box;">

            <!-- Container -->
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.03);">

                <!-- Brand Header -->
                <div style="background-color: #111827; padding: 25px 30px;">
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                            <td align="left" valign="middle">
                                <h1 style="margin: 0; color: #ffffff; font-size: 26px; font-weight: 700; letter-spacing: 0.5px;">
                                    Sleek<span style="color: #3b82f6;">Mind</span>
                                </h1>
                                <p style="margin: 8px 0 0 0; color: #9ca3af; font-size: 11px; letter-spacing: 0.3px;">
                                    Build Together. Collaborate Smarter. Create with AI.
                                </p>
                            </td>
                            <td align="right" valign="middle">
                                <img src="https://cdn.postimage.me/2026/08/26/brain-circuit-1.png"
                                    alt="SleekMind Logo"
                                    width="80"
                                    style="display: block; max-width: 80px; height: auto; border: 0;" />
                            </td>
                        </tr>
                    </table>
                </div>

                <!-- Email Body -->
                <div style="padding: 40px 30px; text-align: left;">

                    <h2 style="margin: 0 0 20px 0; color: #111827; font-size: 24px; font-weight: 700; text-align: center;">
                        Welcome Back to SleekMind! 🚀
                    </h2>

                    <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 20px 0;">
                        Hi ${name},
                    </p>

                    <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 24px 0;">
                        Great to have you back! Your collaborative workspace is ready. SleekMind brings your projects, teammates, conversations, and AI-powered development tools together in one place. Pick up where you left off and keep turning your ideas into reality.
                    </p>

                    <!-- Call to Action -->
                    <div style="text-align: center; margin: 35px 0;">
                        <a href="https://sleekmind.vercel.app"
                          style="background-color: #3b82f6; color: #ffffff; padding: 14px 32px; text-decoration: none; font-size: 16px; font-weight: 600; border-radius: 6px; display: inline-block;">
                            Open Your Workspace
                        </a>
                    </div>

                    <!-- Features -->
                    <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 6px; padding: 20px; margin-bottom: 30px;">

                        <h3 style="margin: 0 0 12px 0; font-size: 16px; color: #111827; font-weight: 600;">
                            Here's what you can do with SleekMind:
                        </h3>

                        <ul style="margin: 0; padding-left: 20px; color: #4b5563; font-size: 15px; line-height: 1.6;">

                            <li style="margin-bottom: 10px;">
                                <strong>Project Management:</strong> Create and manage your development projects in a dedicated workspace.
                            </li>

                            <li style="margin-bottom: 10px;">
                                <strong>Team Collaboration:</strong> Invite collaborators and work together on shared projects.
                            </li>

                            <li style="margin-bottom: 10px;">
                                <strong>Real-Time Team Chat:</strong> Communicate instantly with your project collaborators through dedicated chat rooms.
                            </li>

                            <li style="margin-bottom: 10px;">
                                <strong>AI Chat Assistant:</strong> Get intelligent assistance directly inside your project conversations whenever you need it.
                            </li>

                            <li style="margin-bottom: 0;">
                                <strong>AI-Powered Code Generation:</strong> Describe what you want to build and let your AI assistant help generate code files for your project.
                            </li>

                        </ul>
                    </div>

                    <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 24px 0;">
                        Whether you're building solo or collaborating with a team, SleekMind gives you the tools to communicate, create, and build smarter. Jump back in and keep making progress!
                    </p>

                    <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0;">
                        Happy Building,<br>
                        <strong style="color: #111827;">The SleekMind Team</strong>
                    </p>

                </div>

                <!-- Footer -->
                <div style="background-color: #f9fafb; padding: 24px; text-align: center; font-size: 13px; line-height: 1.5; color: #9ca3af; border-top: 1px solid #f3f4f6;">

                    <p style="margin: 0 0 10px 0;">
                        &copy; 2026 SleekMind. All rights reserved.
                    </p>

                    <p style="margin: 0;">
                        Need help? Contact our
                        <a href="mailto:support@sleekmind.com" style="color: #3b82f6; text-decoration: none;">
                            Support Team
                        </a>.
                    </p>

                </div>

            </div>
        </div>
    </body>
    </html>`,
  otp: (otp) => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>SleekMind - Password Reset</title>

        <style type="text/css">
            body, table, td, a {
                -webkit-text-size-adjust: 100%;
                -ms-text-size-adjust: 100%;
            }
        </style>
    </head>

    <body style="margin: 0; padding: 0; background-color: #f4f7f9; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333333;">

        <!-- Wrapper -->
        <div style="width: 100%; background-color: #f4f7f9; padding: 40px 15px; box-sizing: border-box;">

            <!-- Container -->
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.03);">

                <!-- Brand Header -->
                <div style="background-color: #111827; padding: 25px 30px;">
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                            <td align="left" valign="middle">
                                <h1 style="margin: 0; color: #ffffff; font-size: 26px; font-weight: 700; letter-spacing: 0.5px;">
                                    Sleek<span style="color: #3b82f6;">Mind</span>
                                </h1>

                                <p style="margin: 8px 0 0 0; color: #9ca3af; font-size: 11px; letter-spacing: 0.3px;">
                                    Build Together. Collaborate Smarter. Create with AI.
                                </p>
                            </td>

                            <td align="right" valign="middle">
                                <img
                                    src="https://cdn.postimage.me/2026/08/26/brain-circuit-1.png"
                                    alt="SleekMind Logo"
                                    width="80"
                                    style="display: block; max-width: 80px; height: auto; border: 0;"
                                />
                            </td>
                        </tr>
                    </table>
                </div>

                <!-- Email Body -->
                <div style="padding: 40px 30px; text-align: center;">

                    <h2 style="margin: 0 0 24px 0; color: #111827; font-size: 22px; font-weight: 700;">
                        Password Reset Request 🔐
                    </h2>

                    <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 10px 0; text-align: left;">
                        Hi there,
                    </p>

                    <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 24px 0; text-align: left;">
                        We received a request to reset the password for your SleekMind account. Use the One-Time Password (OTP) below to securely verify your identity and reset your password.
                    </p>

                    <!-- OTP Box -->
                    <div style="margin: 30px 0;">
                        <div style="display: inline-block; background-color: #f3f4f6; border: 1px dashed #d1d5db; padding: 16px 32px; border-radius: 6px; font-size: 36px; font-weight: 700; letter-spacing: 8px; color: #1d4ed8;">
                            ${otp}
                        </div>
                    </div>

                    <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin: 0 0 24px 0; text-align: left;">
                        This code is valid for the next
                        <strong style="color: #111827;">10 minutes</strong>.
                        Please enter it on the password reset page before it expires. If it expires, you can request a new code.
                    </p>

                    <!-- Security Note -->
                    <div style="font-size: 14px; line-height: 1.5; color: #6b7280; background-color: #fdfbf7; border-left: 4px solid #f59e0b; padding: 12px 16px; margin: 30px 0 0 0; text-align: left; border-radius: 4px;">

                        <strong style="color: #4b5563;">Security Tip:</strong>
                        Your account security matters to us. SleekMind will never ask you to share your password or sensitive account details through email. Never share this OTP with anyone. If you didn't request a password reset, you can safely ignore this email.

                    </div>

                </div>

                <!-- Footer -->
                <div style="background-color: #f9fafb; padding: 24px; text-align: center; font-size: 13px; line-height: 1.5; color: #9ca3af; border-top: 1px solid #f3f4f6;">

                    <p style="margin: 0 0 10px 0;">
                        &copy; 2026 SleekMind. All rights reserved.
                    </p>

                    <p style="margin: 0;">
                        Need help? Contact our
                        <a href="mailto:support@sleekmind.com" style="color: #3b82f6; text-decoration: none;">
                            Support Team
                        </a>.
                    </p>

                </div>

            </div>
        </div>
    </body>
  </html>`
}

export default mailTemplate;