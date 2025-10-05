
'use server';

import { analyzeResume } from '@/ai/flows/ai-resume-feedback';
import { personalizedCareerRoadmap } from '@/ai/flows/personalized-career-roadmap';
import { z } from 'zod';

export type RoadmapState = {
  message?: string;
  roadmap?: string;
  success: boolean;
};

const roadmapSchema = z.object({
  careerGoal: z.string().min(5, { message: 'Career goal must be at least 5 characters long.' }),
  skills: z.string().min(3, { message: 'Skills must be at least 3 characters long.' }),
});

export async function generateRoadmapAction(
  prevState: RoadmapState,
  formData: FormData
): Promise<RoadmapState> {
  const validatedFields = roadmapSchema.safeParse({
    careerGoal: formData.get('careerGoal'),
    skills: formData.get('skills'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.careerGoal?.[0] || validatedFields.error.flatten().fieldErrors.skills?.[0],
      success: false,
    };
  }

  try {
    const skillsArray = validatedFields.data.skills.split(',').map(skill => skill.trim());
    const result = await personalizedCareerRoadmap({
      careerGoal: validatedFields.data.careerGoal,
      skills: skillsArray,
    });
    return { roadmap: result.roadmap, success: true };
  } catch (e) {
    return { message: 'Failed to generate roadmap. Please try again.', success: false };
  }
}

export type ResumeState = {
  message?: string;
  feedback?: string;
  success: boolean;
};

const resumeSchema = z.object({
  resumeText: z.string().min(50, { message: 'Resume text must be at least 50 characters long.' }),
});

export async function getResumeFeedbackAction(
  prevState: ResumeState,
  formData: FormData
): Promise<ResumeState> {
  const validatedFields = resumeSchema.safeParse({
    resumeText: formData.get('resumeText'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.flatten().fieldErrors.resumeText?.[0],
      success: false,
    };
  }
  
  try {
    const result = await analyzeResume({ resumeText: validatedFields.data.resumeText });
    return { feedback: result.feedback, success: true };
  } catch (e) {
    return { message: 'Failed to analyze resume. Please try again.', success: false };
  }
}
