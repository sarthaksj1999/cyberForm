import { Suspense } from "react";
import Form2 from "./Form2";

export default function Home() {
  return (
    <div className=" text-white">
      
     
     <Suspense fallback={<div>Loading...</div>}>
      <Form2/>
     </Suspense>
 
      
      
      </div>

  );
}