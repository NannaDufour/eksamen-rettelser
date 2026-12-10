"use client";
import FormInput from "./FormInput";
import FormTextArea from "./FormTextArea";
import EventSelect from "./EventSelect";
import { ValidationType } from "@/types/types";

const BookATableForm = ({ events, register, errors }: ValidationType) => {
  return (
    <div>
      <div className="md:grid md:grid-cols-2 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="block text-secondary-text" htmlFor="name">
            NAME
          </label>
          <FormInput
            {...register("name")}
            id="name"
            type="text"
            placeholder="Your Name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label className="block text-secondary-text" htmlFor="email">
            E-MAIL
          </label>
          <FormInput
            {...register("email")}
            id="email"
            type="email"
            placeholder="Your Email"
          />
          {errors.email && (
            <div className="text-red-500">{errors.email.message}</div>
          )}
        </div>
        <div className="flex flex-col gap-2">
          {" "}
          <label className="block text-secondary-text" htmlFor="tablenumber">
            TABLE NUMBER
          </label>
          <FormInput
            {...register("tablenumber", { valueAsNumber: true })}
            id="tablenumber"
            type="number"
            placeholder="Table Number"
            readOnly
          />
          {errors.tablenumber && (
            <div className="text-red-500">{errors.tablenumber.message}</div>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label className="block text-secondary-text" htmlFor="guests">
            GUESTS
          </label>
          <FormInput
            {...register("guests", { valueAsNumber: true })}
            id="guests"
            type="number"
            placeholder="Number of Guest"
          />
          {errors.guests && (
            <div className="text-red-500">{errors.guests.message}</div>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label className="block text-secondary-text" htmlFor="eventId">
            EVENT
          </label>
          <EventSelect
            id="eventId"
            events={events}
            {...register("eventId", { valueAsNumber: true })}
          />
          {errors.eventId && (
            <div className="text-red-500">{errors.eventId.message}</div>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label className="block text-secondary-text" htmlFor="phone">
            PHONE NUMBER
          </label>
          <FormInput
            {...register("phone")}
            id="phone"
            type="tel"
            placeholder="Your Contact Number"
          />
          {errors.phone && (
            <div className="text-red-500">{errors.phone.message}</div>
          )}
        </div>
      </div>
      <div className="flex flex-col gap-2 mt-4">
        <label className="block text-secondary-text" htmlFor="content">
          COMMENT
        </label>
        <FormTextArea
          id="content"
          {...register("content")}
          placeholder="Your Comment"
        />
        {errors.content && (
          <div className="text-red-500">{errors.content.message}</div>
        )}
      </div>
    </div>
  );
};

export default BookATableForm;
