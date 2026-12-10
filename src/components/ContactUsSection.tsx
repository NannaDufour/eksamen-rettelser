"use client";
import FormInput from "@/components/FormInput";
import FormTextArea from "@/components/FormTextArea";
import { useState } from "react";
import { contactSchema, type ContactForm } from "@/schema/formSchema";
import { Button } from "./ui/button";
import { sendContactInfo } from "@/app/actions/actions";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactFormType } from "@/types/types";

const initialState = {
  name: "",
  email: "",
  content: "",
};

const ContactUsSection = () => {
  const [serverMessage, setServerMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormType>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    defaultValues: initialState,
  });

  const onSubmit: SubmitHandler<ContactFormType> = async (data) => {
    const result = await sendContactInfo(data);
    setServerMessage(result.message);
    if (result.success) reset(initialState);
  };

  return (
    <section className="bg-background ">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="w-full md:w-1/2 flex flex-col place-self-center mt-15 mb-15">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-secondary-text">
                NAME
              </label>
              <FormInput
                {...register("name")}
                id="name"
                type="text"
                placeholder="Your Name"
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-secondary-text">
                E-MAIL
              </label>
              <FormInput
                {...register("email")}
                id="email"
                type="email"
                placeholder="Your Email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="content" className="text-secondary-text">
                YOUR COMMENT
              </label>
              <FormTextArea
                {...register("content")}
                id="content"
                placeholder="Your Comment"
              />
              {errors.content && (
                <p className="text-red-500 text-sm">{errors.content.message}</p>
              )}

              <Button
                disabled={isSubmitting}
                variant="formButton"
                size="formButton"
                type="submit"
              >
                {isSubmitting ? "Sending.." : "SEND"}
              </Button>
              {serverMessage && (
                <p className="text-white mt-3">{serverMessage}</p>
              )}
            </div>
          </div>
        </div>
      </form>
    </section>
  );
};

export default ContactUsSection;
