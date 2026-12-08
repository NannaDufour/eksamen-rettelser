"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { WelcomeCardType } from "@/types/types";
import { Button } from "./ui/button";
import { useState } from "react";

const WelcomeCard = ({ title, image, alt, icon }: WelcomeCardType) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="group">
      <div className="relative overflow-hidden">
        <Image
          className="w-full h-auto"
          src={image}
          width={200}
          height={400}
          alt={alt}
        />

        <Card
          className={`absolute inset-0 flex bg-black border-y-2 border-active-nav justify-center text-center transition-opacity duration-400
            ${open ? "opacity-100" : "opacity-0 pointer-events-none"}
            md:pointer-events-auto md:opacity-0 md:group-hover:opacity-100`}
        >
          <figure className="absolute top-0 left-0 w-20 h-20 before:content-[''] before:absolute before:inset-0 before:bg-active-nav"></figure>
          <CardHeader>
            <Image
              className={`border-2 border-active-nav p-4 w-20 h-20 rounded-sm place-self-center m-5 transition duration-300 ease-out
                ${open ? "scale-100" : "scale-50"}
                md:scale-50 md:group-hover:scale-100`}
              src={icon}
              alt={alt}
              width={40}
              height={40}
            />
            <CardTitle
              className={`text-white text-2xl transition duration-500 ease-out
                ${open ? "scale-100" : "scale-50"}
                md:scale-50 md:group-hover:scale-100`}
            >
              {title}
            </CardTitle>
          </CardHeader>

          <CardContent>
            <p className="text-primary-text m-2 md:translate-x-10 opacity-100 md:opacity-0 transition-all duration-700 ease-in group-hover:translate-x-0 group-hover:opacity-100">
              There are many variants of passages of Lorem Ipsum available, but
              the majority have sufferede an alteration in some form, by
              injected humour, or randomised words which don't look slightly
              believeble.
            </p>
          </CardContent>
          <figure className="absolute bottom-0 right-0 w-20 h-20 after:content-[''] after:absolute after:inset-0 after:bg-active-nav"></figure>
        </Card>
      </div>
      <div className="flex justify-center mb-10 md:hidden">
        <Button
          variant="formButton"
          onClick={() => setOpen(!open)}
          size="formButton"
        >
          {open ? "Show less" : "Read more"}
        </Button>
      </div>
    </div>
  );
};

export default WelcomeCard;
