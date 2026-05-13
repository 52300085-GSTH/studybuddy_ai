'use server'

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

/**
 * Creates a new study project (subject)
 */
export async function createProject(title: string, syllabusText: string, userId: string) {
  try {
    const project = await prisma.project.create({
      data: {
        title,
        syllabusText,
        userId,
      },
    });
    revalidatePath('/dashboard');
    return { success: true, project };
  } catch (error) {
    console.error('Create Project Error:', error);
    return { success: false, error: 'Failed to create project' };
  }
}

/**
 * Saves the AI analysis result to the database
 */
export async function saveAnalysis(projectId: string, data: any) {
  try {
    const analysis = await prisma.analysis.create({
      data: {
        projectId,
        coverage: data.coveragePercentage,
        resultJson: data, // Stores gaps, covered topics, etc.
        studyTimeline: data.suggestedTimeline,
      },
    });
    revalidatePath(`/dashboard/project/${projectId}`);
    return { success: true, analysis };
  } catch (error) {
    console.error('Save Analysis Error:', error);
    return { success: false, error: 'Failed to save analysis' };
  }
}

/**
 * Retrieves project details and its analysis history
 */
export async function getProjectDetails(projectId: string) {
  try {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        analyses: {
          orderBy: { createdAt: 'desc' },
        },
        materials: true,
      },
    });
    return { success: true, project };
  } catch (error) {
    console.error('Get Project Error:', error);
    return { success: false, error: 'Failed to fetch project details' };
  }
}

/**
 * Temp function to handle user creation (replace with real Auth later)
 */
export async function getOrCreateUser(email: string, name: string) {
  try {
    const user = await prisma.user.upsert({
      where: { email },
      update: { name },
      create: { email, name },
    });
    return { success: true, user };
  } catch (error) {
    console.error('User Auth Error:', error);
    return { success: false, error: 'Auth failed' };
  }
}
