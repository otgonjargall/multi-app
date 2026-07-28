"use client";
import * as z from "zod";
import StepTwo from "@/compoments/Steptwo";
import StepOne from "../compoments/StepOne";
import Image from "next/image";
import { useState } from "react";
import StepThree from "@/compoments/StepTree";

export default function Home() {
  //onoodoriin 5-13 odor//
  const [current, setCurrent] = useState(0);
  const [data, setData] = useState({});

  const dataSchema = z.object({
    username: z.string().min(2, { error: "Too shot" }).max(20),
    lastname: z.string(),
    fistname: z.string(),
    phoneNumber: z.number(),
    email: z.string().regex("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"),
    password: z.string(),
    confirmPassword: z.string(),
    image: z.string(),
    date: z.iso.date(),
  });

  const StepComponent = [StepOne, StepTwo, StepThree][current];

  const handleOnNext = () => {
    const result = dataSchema.safeParse(dataSchema);
    console.log(result);
    setCurrent(current + 1);
  };

  const handleOnBack = () => setCurrent(current - 1);

  const handleInputValue = (inputValue, key) => {
    setData({ ...data, [key]: inputValue });
  };
  console.log(data);
  //onoodoriin 5-14 odor//

  // onoodoriin 5-15 odor//

  return (
    <div className="flex items-center  bg-blue-300  justify-center h-sreen">
      <div className="w-/[480px] h-[/655px] p-8 rounded-lg bg-white flex flex-col justify-between ">
        <div className="flex flex-col gap-2">
          <Image
            src="/logo.svg"
            width={60}
            height={60}
            alt="Pinecone logo"
          ></Image>
          <h1 className="text-[#202124] text-[26px] font-semibold leading-normal">
            join us 😎
          </h1>
          <p className=" text-[#8E8E8E] text-[18px] font-normal">
            Please provide all current information accurately.
          </p>
        </div>
        {/* <StepOne></StepOne> */}
        <StepComponent handleInputValue={handleInputValue} />
        {/* <StepThree></StepThree> */}
        <div className="flex gap-3">
          <button
            onClick={handleOnBack}
            className="py-3 px-2.5 rounded-md mt-15 bg-black w-full"
          >
            <p className=" flex items-center justify-center">
              back {current}
              <img src="zuun.svg" width={24} height={24} alt="zuun logo"></img>
            </p>
          </button>
          <button
            onClick={handleOnNext}
            className="py-3 px-2.5 rounded-md mt-15 bg-black w-full"
            type="button"
          >
            <p className=" flex items-center justify-center gap-3">
              Continue {current}
              <img
                src="baruun.svg"
                width={24}
                height={24}
                alt="baruun logo"
              ></img>
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
