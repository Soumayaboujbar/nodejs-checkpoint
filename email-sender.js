const nodemailer = require('nodemailer');

let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'MYEMAIL@gmail.com',
    pass: 'MYPASSWORD'
  }
});

let mailOptions = {
  from: 'MYEMAIL@gmail.com',
  to: 'OEMAIL@gmail.com',
  subject: 'Test Email from Node.js',
  text: 'Hello! This is a test email sent from Node.js'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log(error);
  }
  console.log('Email sent: ' + info.response);
});
