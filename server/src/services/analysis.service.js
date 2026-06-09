import { Between } from "typeorm";
import { ticketRepo } from "../repository/index.js";

export async function getTicketVolumeService(query) {
  return await ticketRepo.count({
    where: {
      createdAt: Between(new Date(query.startDate), new Date(query.endDate)),
      ...(query.departmentId && { department: { id: query.departmentId } }),
    },
    relations: { department: true },
  });
}

export async function getResolutionTimeService() {
  return await ticketRepo.getResolutionTime();
}

export async function getSLAComplianceService() {
  return await ticketRepo.getSLACompliance();
}

export async function getAgentProductivityService() {
  return await ticketRepo.getAgentProductivity();
}

export async function getDepartmentPerformanceService() {
  return await ticketRepo.getDepartmentPerformance();
}

export async function getEscalationTrendsService() {
  return await ticketRepo.getEscalationTrends();
}
