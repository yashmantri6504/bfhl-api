const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

const FULL_NAME = "yash_mantri";         
const DOB_DDMMYYYY = "17091999"; 
const EMAIL = "yash@xyz.com"; 
const ROLL = "ABCD123";  

const userId = () => `${FULL_NAME}_${DOB_DDMMYYYY}`;

const isNumberStr = (s) =>
  typeof s === "string" && /^-?\d+$/.test(s.trim());

const isAlphaStr = (s) =>
  typeof s === "string" && /^[A-Za-z]+$/.test(s.trim());

app.get("/", (_req, res) => res.send("BFHL API running"));

app.post("/bfhl", (req, res) => {
  try {
    const data = req.body?.data;
    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        user_id: userId(),
        email: EMAIL,
        roll_number: ROLL,
        message: "`data` must be an array",
      });
    }

    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];
    const special_characters = [];
    const lettersForConcat = [];
    let sum = 0;

    for (let raw of data) {
      let item = typeof raw === "string" ? raw : String(raw);

      if (isNumberStr(item)) {
        const n = parseInt(item, 10);
        sum += n;
        if (n % 2 === 0) even_numbers.push(item);
        else odd_numbers.push(item);
      } else if (isAlphaStr(item)) {
        alphabets.push(item.toUpperCase());
        lettersForConcat.push(...item.split(""));
      } else {
        special_characters.push(item);
      }
    }

    const concat_string = lettersForConcat
      .reverse()
      .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    return res.status(200).json({
      is_success: true,
      user_id: userId(),
      email: EMAIL,
      roll_number: ROLL,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sum),
      concat_string,
    });
  } catch (err) {
    return res.status(500).json({
      is_success: false,
      user_id: userId(),
      email: EMAIL,
      roll_number: ROLL,
      message: "Internal server error",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});