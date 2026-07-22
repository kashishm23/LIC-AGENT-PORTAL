const Admin = require("../models/admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// ==============================
// One Time Admin Setup
// ==============================

const setupAdmin = async (req, res) => {

  try {

    const adminExists = await Admin.findOne();


    if (adminExists) {

      return res.status(400).json({
        message: "Admin already exists",
      });

    }


    const { name, email, password } = req.body;


    const hashedPassword = await bcrypt.hash(
      password,
      10
    );


    const admin = await Admin.create({

      name,

      email,

      password: hashedPassword,

    });



    res.status(201).json({

      message: "Admin Created Successfully",

      admin: {

        id: admin._id,

        name: admin.name,

        email: admin.email,

      },

    });


  } catch (error) {

    res.status(500).json({

      message: error.message,

    });

  }

};





// ==============================
// Login Admin
// ==============================

const loginAdmin = async (req, res) => {

  try {


    const { email, password } = req.body;



    const admin = await Admin.findOne({
      email
    });



    if (!admin) {

      return res.status(401).json({

        message: "Invalid Email or Password",

      });

    }




    const isMatch = await bcrypt.compare(

      password,

      admin.password

    );




    if (!isMatch) {

      return res.status(401).json({

        message: "Invalid Email or Password",

      });

    }





    const token = jwt.sign(

      {
        id: admin._id,
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "7d",
      }

    );





    res.json({

      message: "Login Successful",


      token,



      admin: {

        id: admin._id,

        name: admin.name,

        email: admin.email,

      },


    });



  } catch (error) {


    res.status(500).json({

      message: error.message,

    });


  }

};







// ==============================
// Change Password
// ==============================

const changePassword = async (req, res) => {


  try {


    const {
      oldPassword,
      newPassword
    } = req.body;



    const admin = await Admin.findById(
      req.admin.id
    );




    if (!admin) {


      return res.status(404).json({

        message: "Admin not found",

      });


    }





    const isMatch = await bcrypt.compare(

      oldPassword,

      admin.password

    );





    if (!isMatch) {


      return res.status(400).json({

        message: "Old password is incorrect",

      });


    }






    const hashedPassword = await bcrypt.hash(

      newPassword,

      10

    );





    admin.password = hashedPassword;


    await admin.save();






    res.json({

      message: "Password changed successfully",

    });






  } catch(error) {


    res.status(500).json({

      message: error.message,

    });


  }


};




// ==============================
// Change Email
// ==============================

const changeEmail = async (req, res) => {

  try {

    const { newEmail } = req.body;


    const admin = await Admin.findById(
      req.admin.id
    );


    if (!admin) {

      return res.status(404).json({

        message: "Admin not found"

      });

    }



    const emailExists = await Admin.findOne({
      email: newEmail
    });



    if (emailExists) {

      return res.status(400).json({

        message: "Email already exists"

      });

    }



    admin.email = newEmail;


    await admin.save();



    res.json({

      message: "Email changed successfully",

      email: admin.email

    });



  } catch(error) {


    res.status(500).json({

      message: error.message

    });


  }

};



module.exports = {

  setupAdmin,

  loginAdmin,

  changePassword,

  changeEmail,
};