const asyncHandler = require('express-async-handler');
const Contact = require('../Model/Contact.js');

const getAllData = asyncHandler(async (req, res) => {
  const contacts = await Contact.find();

  if (contacts.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No contacts found",
    });
  }

  res.status(200).json({
    success: true,
    data: contacts,
  });
});

const getSingleData = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }
  res.status(200).json(contact);
});

// POST data controller
const postData = asyncHandler(async (req, res) => {
//   console.log("body of post:", req.body);

  const { name, email, phone } = req.body;

  // validation
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("All fields are mandatory");
  }

  // create new contact in DB
  const contact = await Contact.create({
    name,
    email,
    phone,
  });

  res.status(201).json({
    success: true,
    message: "Contact added successfully",
    data: contact,
  });
});

const putData = asyncHandler(async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }

  res.status(200).json({
    success: true,
    message: "Contact updated successfully",
    data: contact,
  });
});

const deleteData = asyncHandler(async (req, res) => {
  const contact = await Contact.findByIdAndDelete(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }

  res.status(200).json({
    success: true,
    message: "Contact deleted successfully",
  });
});

module.exports = {
  getAllData,
  getSingleData,
  postData,
  putData,
  deleteData,
};
