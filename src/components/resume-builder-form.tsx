
'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useFieldArray, useForm } from "react-hook-form"
import * as z from "zod"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { PlusCircle, Trash2 } from "lucide-react"

const resumeSchema = z.object({
  fullName: z.string().min(2, { message: "Full name is required." }),
  email: z.string().email(),
  phoneNumber: z.string().min(10, { message: "Phone number is required." }),
  linkedin: z.string().url().optional().or(z.literal('')),
  github: z.string().url().optional().or(z.literal('')),
  summary: z.string().max(500).optional(),
  experience: z.array(
    z.object({
      jobTitle: z.string().min(2, { message: "Job title is required." }),
      company: z.string().min(2, { message: "Company is required." }),
      startDate: z.string().min(4, { message: "Start date is required." }),
      endDate: z.string().min(4, { message: "End date is required." }),
      description: z.string().min(10, { message: "Description is required." }),
    })
  ),
  education: z.array(
    z.object({
      degree: z.string().min(2, { message: "Degree is required." }),
      school: z.string().min(2, { message: "School is required." }),
      graduationDate: z.string().min(4, { message: "Date is required." }),
    })
  ),
  skills: z.string().min(2, { message: "Please list some skills." }),
})

type ResumeFormValues = z.infer<typeof resumeSchema>

export function ResumeBuilderForm() {
  const form = useForm<ResumeFormValues>({
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      linkedin: "",
      github: "",
      summary: "",
      experience: [],
      education: [],
      skills: "",
    },
  })

  const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({
    name: "experience",
    control: form.control,
  });

  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({
    name: "education",
    control: form.control,
  });

  function onSubmit(data: ResumeFormValues) {
    // In a real app, this would generate a PDF or display a preview.
    console.log(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="space-y-4">
            <h3 className="text-lg font-medium">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <FormField control={form.control} name="fullName" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                 <FormField control={form.control} name="linkedin" render={({ field }) => (
                    <FormItem>
                        <FormLabel>LinkedIn URL</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                 <FormField control={form.control} name="github" render={({ field }) => (
                    <FormItem>
                        <FormLabel>GitHub URL</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
            </div>
             <FormField control={form.control} name="summary" render={({ field }) => (
                <FormItem>
                    <FormLabel>Professional Summary</FormLabel>
                    <FormControl><Textarea placeholder="A brief summary of your career and skills..." {...field} /></FormControl>
                    <FormMessage />
                </FormItem>
            )} />
        </div>

        <div>
            <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-medium">Work Experience</h3>
                <Button type="button" variant="outline" size="sm" onClick={() => appendExp({ jobTitle: '', company: '', startDate: '', endDate: '', description: '' })}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Experience
                </Button>
            </div>
            {expFields.map((field, index) => (
                <div key={field.id} className="rounded-lg border p-4 mb-4 relative space-y-4">
                    <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeExp(index)}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField control={form.control} name={`experience.${index}.jobTitle`} render={({ field }) => (<FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name={`experience.${index}.company`} render={({ field }) => (<FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name={`experience.${index}.startDate`} render={({ field }) => (<FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g., Jan 2022" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name={`experience.${index}.endDate`} render={({ field }) => (<FormItem><FormLabel>End Date</FormLabel><FormControl><Input placeholder="e.g., Present" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                    <FormField control={form.control} name={`experience.${index}.description`} render={({ field }) => (<FormItem><FormLabel>Description</FormLabel><FormControl><Textarea placeholder="Describe your responsibilities and achievements..." {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
            ))}
        </div>
        
         <div>
            <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-medium">Education</h3>
                <Button type="button" variant="outline" size="sm" onClick={() => appendEdu({ degree: '', school: '', graduationDate: '' })}>
                    <PlusCircle className="mr-2 h-4 w-4" /> Add Education
                </Button>
            </div>
            {eduFields.map((field, index) => (
                <div key={field.id} className="rounded-lg border p-4 mb-4 relative space-y-4">
                     <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeEdu(index)}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField control={form.control} name={`education.${index}.degree`} render={({ field }) => (<FormItem><FormLabel>Degree</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name={`education.${index}.school`} render={({ field }) => (<FormItem><FormLabel>School</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                    <FormField control={form.control} name={`education.${index}.graduationDate`} render={({ field }) => (<FormItem><FormLabel>Graduation Date</FormLabel><FormControl><Input placeholder="e.g., May 2024" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
            ))}
        </div>

        <FormField control={form.control} name="skills" render={({ field }) => (
            <FormItem>
                <FormLabel>Skills</FormLabel>
                <FormDescription>List your skills, separated by commas.</FormDescription>
                <FormControl><Textarea placeholder="e.g., React, Node.js, Python, Figma..." {...field} /></FormControl>
                <FormMessage />
            </FormItem>
        )} />


        <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Preview Resume</Button>
      </form>
    </Form>
  )
}
