const express = require("express");
const router = express.Router();

const Form = require("../models/Form");

// CREATE
router.post("/submit", async (req, res) => {

  try {

    const form = await Form.create(req.body);

    res.json({
      success: true,
      message: "Form Submitted Successfully",
      data: form
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});

// READ
router.get("/all", async (req, res) => {

  try {

    const forms = await Form.find();

    res.json(forms);

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});

// UPDATE
router.put("/:id", async (req, res) => {

  try {

    const updated = await Form.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      data: updated
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});

// DELETE
router.delete("/:id", async (req, res) => {

  try {

    await Form.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});

module.exports = router;