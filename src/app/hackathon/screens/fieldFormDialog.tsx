"use client";

import React from "react";
import { motion } from "motion/react";
import { type Operation } from "~/store/types";
import { type OperationFormType } from "~/app/operations/editOperation";
import { type UseFormReturn } from "react-hook-form";
import FieldForm from "~/app/hackathon/form/fieldForm";
import { Device } from "./device";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { type Screen } from "~/shared/getScreensForOperation";
import { PencilIcon } from "lucide-react";

interface FieldFormDialogProps {
  form: UseFormReturn<OperationFormType>;
  screen: Screen;
}
export function FieldFormDialog({ form, screen }: FieldFormDialogProps) {
  // console.log("screen", screen);
  return (
    <>
      <ul className="mx-auto w-full max-w-2xl gap-4">
        {form
          .watch("fields")
          ?.filter((field) => {
            if ("fields" in field) return false;
            return screen.map((item) => item.label).includes(field.label ?? "");
          })
          .map((field, index) => {
            const equivalentScreen = screen.find(
              (item) => item.label === field.label,
            );
            const card = {
              title: field.path,
              description: "format" in field ? field.format : "",
              ctaText: "View",
              ctaLink: "#",
            };
            return (
              <Dialog key={`dialog-${card.title}-${index}`}>
                <DialogTrigger className="relative w-full px-4 py-2 text-left text-black hover:bg-black/10">
                  <div className="flex flex-col justify-start">
                    <Device.ContentText>
                      {equivalentScreen?.label}
                      <PencilIcon className="absolute right-4 h-4 w-4" />
                    </Device.ContentText>
                    <Device.HeadingText>{card.description}</Device.HeadingText>
                  </div>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle>{screen?.[index]?.label}</DialogTitle>
                  <FieldForm field={field} form={form} index={index} />
                </DialogContent>
              </Dialog>
            );
          })}
      </ul>
    </>
  );
}

export const CloseIcon = () => {
  return (
    <motion.svg
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.05,
        },
      }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-black"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
};
