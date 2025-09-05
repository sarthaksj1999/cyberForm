import axios from "axios";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json(); // Client se data parse karein
    // console.log(body);
    
    const response = await axios.post("https://cyber-risk-insurability.onrender.com/submit", body, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    // console.log(response.data);
    

    return NextResponse.json(response.data, { status: response.status });
  } catch (error) {
    console.log(error);
    
    return NextResponse.json(
      { error: error.response ? error.response.data : "Something went wrong" },
      { status: error.response ? error.response.status : 500 }
    );
  }
}
