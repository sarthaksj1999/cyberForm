// import axios from "axios";
// import { NextResponse } from "next/server";

// export async function POST(req) {
//   try {
//     // Parse FormData from the request
//     const formData = await req.formData();

//     // Extract values from FormData
//     const assessmentType = formData.get("assessmentType");
//     const file = formData.get("file");

//     if (!assessmentType || !file) {
//       return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
//     }

//     // Convert the file to a buffer
//     const fileBuffer = Buffer.from(await file.arrayBuffer());

//     // Prepare a new FormData to send to the external API
//     const externalFormData = new FormData();
//     externalFormData.append("assessmentType", assessmentType);
//     externalFormData.append("file", new Blob([fileBuffer]), file.name);

//     // Send data to external API
//     const response = await axios.post(
//       "https://cyber-risk-insurability.onrender.com/parse_assessment",
//       externalFormData,
//       {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       }
//     );
//     console.log(response.data);
    

//     return NextResponse.json(response.data, { status: 200 });
//   } catch (error) {
//     console.error("Error:", error);
//     return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
//   }
// }

import axios from "axios";
import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";
import fs from "fs";

const UPLOAD_DIR = path.join(process.cwd(), "public/uploads/pentestRecord");

export async function POST(req) {
  try {
    // Ensure upload directory exists
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }

    // Parse FormData from the request
    const formData = await req.formData();

    // Extract values from FormData
    const assessmentType = formData.get("assessmentType");
    const file = formData.get("file");

    if (!assessmentType || !file) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Convert the file to a buffer
    const fileBuffer = Buffer.from(await file.arrayBuffer());

    // Define file path for saving
    const fileName = `${Date.now()}_${file.name}`;
    const filePath = path.join(UPLOAD_DIR, fileName);

    // Save the file
    await writeFile(filePath, fileBuffer);

    // Prepare a new FormData to send to the external API
    const externalFormData = new FormData();
    externalFormData.append("assessmentType", assessmentType);
    externalFormData.append("file", new Blob([fileBuffer]), file.name);

    // Send data to external API
    const response = await axios.post(
      "https://cyber-risk-insurability.onrender.com/parse_assessment",
      externalFormData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    // Construct file URL
    const fileUrl = `/uploads/pentestRecord/${fileName}`;

    return NextResponse.json(
      {
        success: true,
        score: response.data.score,
        vulnerabilityData: response.data.pdf_data,
        fileUrl,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
