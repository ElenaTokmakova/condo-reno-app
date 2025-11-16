// app/api/projects/route.ts

import { NextResponse } from 'next/server';
import { addProject, getProjects } from '@lib/fakeDb';
import type { ApiResponse, Project } from '@lib/types';

export async function GET() {
  const projects = getProjects();
  const res: ApiResponse<Project[]> = {
    success: true,
    data: projects
  };
  return NextResponse.json(res);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<Project>;

    if (!body.title || !body.unitNumber || !body.buildingName || !body.ownerName || !body.contractorName) {
      const errorRes: ApiResponse<null> = {
        success: false,
        error: 'Missing required fields'
      };
      return NextResponse.json(errorRes, { status: 400 });
    }

    const newProject: Project = {
      id: Date.now().toString(),
      unitNumber: body.unitNumber,
      buildingName: body.buildingName,
      ownerName: body.ownerName,
      contractorName: body.contractorName,
      managerName: body.managerName,
      title: body.title,
      description: body.description || '',
      status: body.status || 'draft',
      startDate: body.startDate,
      endDate: body.endDate,
      createdAt: new Date().toISOString()
    };

    const saved = addProject(newProject);

    const res: ApiResponse<Project> = {
      success: true,
      data: saved
    };
    return NextResponse.json(res, { status: 201 });
  } catch (err) {
    const errorRes: ApiResponse<null> = {
      success: false,
      error: 'Invalid JSON or server error'
    };
    return NextResponse.json(errorRes, { status: 500 });
  }
}
